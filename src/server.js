const express = require('express')
const http = require('http')
const { Server } = require('socket.io')
const cors = require('cors')
const fs = require('fs')

const app = express()
app.use(cors())

const server = http.createServer(app)
const io = new Server(server, { cors: { origin: '*' } })

// ======== VARIÁVEIS GLOBAIS ========
let tempoLeilao = null
let segundosRestantes = 20
let itemAtual = null
let lances = []
let usuarios = {}
let vencedorAtual = null

// ======== CARREGAR ITENS ========
const itens = JSON.parse(fs.readFileSync('./src/Data/itens.json', 'utf8'))

// ======== FUNÇÕES ========

// Gera um número aleatório entre min e max
function randomBetween(min, max) {
  return Math.random() * (max - min) + min
}

function sortearItem() {
  const baseItem = itens[Math.floor(Math.random() * itens.length)]
  const variacaoPercentual = randomBetween(-0.5, 0.5) // -50% a +50%
  const valorExibido = Math.round(baseItem.valorBase * (1 + variacaoPercentual))

  itemAtual = {
    ...baseItem,
    valorExibido,
    variacaoPercentual: Math.round(variacaoPercentual * 100)
  }

  lances = []
  vencedorAtual = null
  io.emit('novoItem', itemAtual)
  console.log(
    `🎁 Novo item: ${itemAtual.nome} (${itemAtual.variacaoPercentual}% → exibido ${valorExibido})`
  )
  resetarTimer()
}

function resetarTimer() {
  if (tempoLeilao) clearInterval(tempoLeilao)
  segundosRestantes = 10
  io.emit('tempoRestante', segundosRestantes)

  tempoLeilao = setInterval(() => {
    segundosRestantes--
    io.emit('tempoRestante', segundosRestantes)

    if (segundosRestantes <= 0) {
      clearInterval(tempoLeilao)
      finalizarLeilao()
    }
  }, 1000)
}

function finalizarLeilao() {
  if (lances.length === 0) {
    io.emit('erro', '⏳ Ninguém deu lance! Reiniciando...')
    return setTimeout(sortearItem, 3000)
  }

  const maiorLance = lances.reduce((a, b) => (a.valor > b.valor ? a : b))
  const vencedor = Object.values(usuarios).find(
    (u) => u.nome === maiorLance.usuario
  )

  if (!vencedor) {
    io.emit('erro', '⚠️ Erro ao identificar o vencedor!')
    return sortearItem()
  }

  // Recompensa real é o valor base, não o exibido
  vencedor.qtdConta += itemAtual.valorBase
  vencedor.lootBox = vencedor.lootBox || []
  vencedor.lootBox.push(itemAtual)

  io.emit('vencedor', {
    nome: vencedor.nome,
    item: itemAtual,
    valor: maiorLance.valor
  })

  // Atualiza saldo e loot no front do vencedor
  io.to(vencedor.socketId).emit('atualizarSaldo', vencedor.qtdConta)
  io.to(vencedor.socketId).emit('lootBoxAtualizada', vencedor.lootBox)

  console.log(
    `🏆 ${vencedor.nome} venceu ${itemAtual.nome} (base ${itemAtual.valorBase}, exibido ${itemAtual.valorExibido})`
  )

  setTimeout(sortearItem, 5000)
}

// ======== SOCKET.IO ========
io.on('connection', (socket) => {
  console.log('🟢 Novo usuário:', socket.id)

  socket.on('login', (usuario) => {
    usuarios[socket.id] = { ...usuario, socketId: socket.id }
    socket.emit('lancesAtuais', lances)
    socket.emit('novoItem', itemAtual)
    socket.emit('tempoRestante', segundosRestantes)
    console.log(`👤 ${usuario.nome} entrou com ${usuario.qtdConta}`)
  })

  socket.on('novoLance', (valor) => {
    const usuario = usuarios[socket.id]
    if (!usuario) return

    if (!itemAtual) {
      socket.emit('erro', '❌ Nenhum item em leilão agora.')
      return
    }

    const lanceAtual = lances[lances.length - 1]
    const maiorLance = lanceAtual ? lanceAtual.valor : itemAtual.valorBase

    if (valor <= maiorLance) {
      socket.emit('erro', `Lance inválido: deve ser maior que ${maiorLance}.`)
      return
    }

    if (usuario.qtdConta < valor) {
      socket.emit('erro', '💸 Saldo insuficiente!')
      return
    }

    // Desconta valor na hora
    usuario.qtdConta -= valor
    io.to(usuario.socketId).emit('atualizarSaldo', usuario.qtdConta)

    const lance = { usuario: usuario.nome, valor, item: itemAtual }
    lances.push(lance)
    io.emit('atualizarLance', lance)

    console.log(`💰 ${usuario.nome} deu lance de ${valor}`)

    resetarTimer()
  })

  socket.on('disconnect', () => {
    console.log('🔴 Saiu:', socket.id)
    delete usuarios[socket.id]
  })
})

// ======== INICIALIZAÇÃO ========
server.listen(4000, () => {
  console.log('🚀 Servidor rodando na porta 4000')
  sortearItem()
})

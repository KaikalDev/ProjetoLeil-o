import LootBox from '../components/lootBox'
import InputDinheiro from '../components/InputDinheiro'
import { LeilaoContainer } from './styles'
import { useEffect, useState } from 'react'
import { io } from 'socket.io-client'
import Login from '../components/Login'

const socket = io('http://localhost:4000')

interface Item {
  id: number
  img: string
  nome: string
  valorBase: number
  valorExibido: number
}

interface Lance {
  usuario: string
  valor: number
  item: Item
}

interface Usuario {
  nome: string
  qtdConta: number
  lootBox?: Item[]
}

const Leilao = () => {
  const [valor, setValor] = useState(0)
  const [lances, setLances] = useState<Lance[]>([])
  const [usuario, setUsuario] = useState<Usuario | undefined>()
  const [itemAtual, setItemAtual] = useState<Item | null>(null)
  const [tempoRestante, setTempoRestante] = useState<number>(0)
  const [erroMsg, setErroMsg] = useState<string | null>(null)
  const [lootBoxAberta, setLootBoxAberta] = useState<boolean>(false)

  useEffect(() => {
    socket.on('lancesAtuais', (dados: Lance[]) => setLances(dados))
    socket.on('novoItem', (novoItem: Item) => {
      setItemAtual(novoItem)
      setLances([])
      setErroMsg(null)
      setLootBoxAberta(false)
    })

    // recebe atualizações de lance (um lance novo)
    socket.on('atualizarLance', (novo: Lance) => {
      setLances((prev) => [...prev, novo])
      setErroMsg(null)
    })

    // servidor envia o tempo restante a cada segundo (recomendado)
    socket.on('tempoRestante', (segundos: number) => setTempoRestante(segundos))

    socket.on('atualizarSaldo', (novoSaldo) =>
      setUsuario((prev) => (prev ? { ...prev, qtdConta: novoSaldo } : prev))
    )
    socket.on('lootBoxAtualizada', (lootBox) =>
      setUsuario((prev) => (prev ? { ...prev, lootBox } : prev))
    )

    // evento específico de vencedor: servidor deve emitir 'vencedor' com {nome, item}
    socket.on(
      'vencedor',
      (data: { nome: string; item: Item; valor: number }) => {
        if (!usuario) return

        if (data.nome === usuario.nome) {
          setErroMsg('🏆 Você venceu! Abrindo sua caixa...')
          // delay pra abrir a loot box
          setTimeout(() => {
            setLootBoxAberta(true)
            setErroMsg(null)
          }, 2000)
        } else {
          setErroMsg(`🏁 ${data.nome} venceu ${data.item.nome}!`)
          setLootBoxAberta(false)
        }

        alert(
          `🏆 ${data.nome} venceu ${data.item.nome} por ${toBRL(data.valor)}`
        )
      }
    )

    socket.on('erro', (msg: string) => {
      setErroMsg(msg)
    })

    return () => {
      socket.off('lancesAtuais')
      socket.off('itemAtual')
      socket.off('atualizarLance')
      socket.off('tempoRestante')
      socket.off('atualizarSaldo')
      socket.off('lootBoxAtualizada')
      socket.off('vencedor')
      socket.off('erro')
    }
  }, [usuario])

  const enviarLance = () => {
    setErroMsg(null)
    if (!usuario || !itemAtual) return

    const maiorLance =
      lances.length > 0 ? Math.max(...lances.map((l) => l.valor)) : 0
    // valor mínimo: maior entre valorBase e maiorLance
    const valorMinimo = Math.max(itemAtual.valorBase, maiorLance)

    if (valor <= valorMinimo) {
      setErroMsg(`Lance inválido: deve ser maior que ${toBRL(valorMinimo)}.`)
      return
    }

    if (usuario.qtdConta < valor) {
      setErroMsg('Saldo insuficiente para esse lance.')
      return
    }

    socket.emit('novoLance', valor)
    setValor(0)
  }

  const handleLogin = (user: Usuario) => {
    setUsuario(user)
    socket.emit('login', user)
  }

  function toBRL(valor: number) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
  }

  if (!usuario) return <Login onSubmit={handleLogin} />

  return (
    <LeilaoContainer className="Container">
      <div className="Box">
        <h1>Leilão Misterioso</h1>

        {itemAtual ? (
          <>
            <LootBox iten={itemAtual} aberta={lootBoxAberta} />
            <h3 style={{ marginTop: 8 }}>
              Valor inicial: {toBRL(itemAtual.valorExibido)}
            </h3>
          </>
        ) : (
          <p>Carregando item...</p>
        )}

        <p style={{ marginTop: 10 }}>⏱ Tempo restante: {tempoRestante}s</p>
      </div>

      <div className="lances">
        <h2>Lances:</h2>
        <ul>
          {lances.length === 0 && <li>Nenhum lance ainda.</li>}
          {lances.map((l, i) => (
            <li key={i}>
              <p>
                {l.usuario}: {toBRL(l.valor)}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div className="userInfos">
        <div className="user">
          <p>Usuário: {usuario.nome}</p>
          <p>Conta: {toBRL(usuario.qtdConta)}</p>
        </div>

        <div className="inputBox">
          <label>Lance: </label>
          <div>
            <InputDinheiro value={valor} onChange={setValor} />
            <button onClick={enviarLance}>Confirmar</button>
          </div>
          {erroMsg && (
            <p style={{ color: 'crimson', marginTop: 6 }}>{erroMsg}</p>
          )}
        </div>
      </div>
    </LeilaoContainer>
  )
}

export default Leilao

import LootBox from '../components/lootBox'
import InputDinheiro from '../components/InputDinheiro'
import { LeilaoContainer } from './styles'
import { useState } from 'react'

const Leilao = () => {
  const [valor, setValor] = useState(0)

  return (
    <LeilaoContainer className="Container">
      <div className="Box">
        <h1>Leilão Misterioso</h1>
        <LootBox />
        <h2>Valor Base: 2.000.000 R$</h2>
      </div>
      <div className="lances">
        <ul>
          <h2>Lances: </h2>
          <li>
            <p>Usuario: 1.000 R$</p>
          </li>
        </ul>
      </div>
      <div className="userInfos">
        <div className="user">
          <p>nome</p>
          <p>conta: 200 R$</p>
        </div>
        <div className="inputBox">
          <label htmlFor="">Lance: </label>
          <div>
            <InputDinheiro value={valor} onChange={setValor} />
            <button>Comfirmar</button>
          </div>
        </div>
      </div>
    </LeilaoContainer>
  )
}

export default Leilao

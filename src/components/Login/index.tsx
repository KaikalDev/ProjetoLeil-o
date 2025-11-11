import { useState } from 'react'
import { LoginContainer } from './styles'

type props = {
  onSubmit: (user: Usuario) => void
}

const Login = ({ onSubmit }: props) => {
  const [nome, setNome] = useState('')
  return (
    <LoginContainer>
      <form action="">
        <h2>Login</h2>
        <div>
          <label htmlFor="">Nome de usuario</label>
          <input
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
        </div>
        <button
          type="button"
          onClick={() => onSubmit({ nome, qtdConta: 2000000 })}
        >
          Entrar
        </button>
      </form>
    </LoginContainer>
  )
}

export default Login

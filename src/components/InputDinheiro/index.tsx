import { useState, useEffect } from 'react'
import { Input } from './styles'

interface InputDinheiroProps {
  value: number
  onChange: (value: number) => void
}

const InputDinheiro = ({ value, onChange }: InputDinheiroProps) => {
  const [display, setDisplay] = useState(formatarReal(value))

  function formatarReal(valor: number) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
  }

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const numeros = e.target.value.replace(/\D/g, '')
    const numeroFormatado = parseFloat(numeros) / 100
    setDisplay(formatarReal(numeroFormatado))
    onChange(numeroFormatado)
  }

  useEffect(() => {
    setDisplay(formatarReal(value))
  }, [value])

  return (
    <Input
      value={display}
      onChange={handleChange}
      type="text"
      inputMode="numeric"
      pattern="[0-9]*"
    />
  )
}

export default InputDinheiro

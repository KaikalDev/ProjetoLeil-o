import { useEffect, useState } from 'react'
import styled, { keyframes } from 'styled-components'

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
`

const fadeOut = keyframes`
  from { opacity: 1; transform: translateY(0); }
  to { opacity: 0; transform: translateY(-10px); }
`

const MsgContainer = styled.div<{ type: string; visible: boolean }>`
  position: fixed;
  top: 20px;
  right: 20px;
  z-index: 9999;
  background: ${({ type }) => (type === 'erro' ? '#ff4d4f' : '#afa84c')};
  color: white;
  padding: 14px 20px;
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
  font-weight: 600;
  letter-spacing: 0.3px;
  animation: ${({ visible }) => (visible ? fadeIn : fadeOut)} 0.4s ease forwards;
`

interface MsgProps {
  msg: string
  type: 'erro' | 'vencedor'
  duration?: number
  onClose?: () => void
}

const Msg = ({ msg, type, duration = 3000, onClose }: MsgProps) => {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false)
      setTimeout(() => onClose && onClose(), 400)
    }, duration)

    return () => clearTimeout(timer)
  }, [duration, onClose])

  return visible ? (
    <MsgContainer type={type} visible={visible}>
      {msg}
    </MsgContainer>
  ) : null
}

export default Msg

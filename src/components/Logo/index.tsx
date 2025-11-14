import styled from 'styled-components'
import LogoImg from '../../image/Logo.png'

const LogoContainer = styled.div`
  position: absolute;
  top: 12px;
  left: 12px;
  img {
    max-width: 70px;
  }
`

const Logo = () => (
  <LogoContainer>
    <img src={LogoImg} alt="Logo" />
  </LogoContainer>
)

export default Logo

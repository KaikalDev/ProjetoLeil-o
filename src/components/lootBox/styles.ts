import { motion } from 'framer-motion'
import styled from 'styled-components'

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding-top: 60px;
`

export const CaixaContainer = styled.div`
  width: 160px;
  height: 360px;
  perspective: 600px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`

export const Base = styled(motion.div)`
  width: 100%;
  height: 28%;
  background: linear-gradient(to top, #b8860b, #daa520);
  border-radius: 0 0 10px 10px;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.4);
`

export const Tampa = styled(motion.div)`
  width: 100%;
  height: 14%;
  background: linear-gradient(to bottom, #8b6914, #a0781c);
  border-radius: 10px 10px 0 0;
  transform-origin: bottom;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.5);
`

export const Item = styled(motion.div)`
  transform: translateY(-90px);
  width: 90px;
  height: 90px;
  background: radial-gradient(circle, #9b30ff, #551a8b);
  border: 3px solid #fff;
  border-radius: 50%;
  box-shadow: 0 0 20px #a020f0, 0 0 40px #8000ff;

  img {
    width: 80px;
    height: 80px;
    object-fit: contain;
  }
`

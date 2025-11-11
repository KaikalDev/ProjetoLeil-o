import { AnimatePresence, useAnimation } from 'framer-motion'
import * as S from './styles'
import { useEffect } from 'react'

interface Item {
  id: number
  img: string
  nome: string
  valorBase: number
}

interface LootBoxProps {
  iten: Item
  aberta?: boolean
}

const LootBox = ({ iten, aberta = false }: LootBoxProps) => {
  const controls = useAnimation()

  useEffect(() => {
    if (aberta) {
      const startAnimation = async () => {
        await controls.start({
          y: -70,
          opacity: 1,
          scale: 1.2,
          transition: { duration: 0.6, ease: 'easeOut' }
        })
        controls.start({
          y: [-60, -70, -60],
          transition: {
            duration: 3,
            ease: 'easeInOut',
            repeat: Infinity
          }
        })
      }
      startAnimation()
    } else {
      // reset visual quando fechada
      controls.start({ opacity: 0, y: 0, scale: 1 })
    }
  }, [aberta, controls])

  return (
    <S.Container>
      <S.CaixaContainer>
        <AnimatePresence>
          {aberta && (
            <S.Item
              animate={controls}
              initial={{ y: 30, opacity: 0, scale: 0 }}
              key="item"
            >
              <img src={iten.img} alt={iten.nome} />
            </S.Item>
          )}
        </AnimatePresence>

        <S.Tampa
          animate={{
            rotateX: aberta ? 0 : -120,
            y: aberta ? 0 : -20
          }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
        <S.Base layout />
      </S.CaixaContainer>
    </S.Container>
  )
}

export default LootBox

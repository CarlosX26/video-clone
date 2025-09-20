import { scale } from "react-native-size-matters"
import styled from "styled-components/native"

interface SpacerProps {
  w?: number
  h?: number
}

const SpacerStyled = styled.View<{
  width?: number
  height?: number
}>`
  width: ${({ width }) => (width ? scale(width) + "px" : "100%")};
  height: ${({ height }) => (height ? scale(height) + "px" : "100%")};
`

export const Spacer = ({ h, w }: SpacerProps) => {
  return <SpacerStyled width={w} height={h} />
}

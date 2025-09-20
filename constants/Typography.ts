import styled from "styled-components/native"

import { scale } from "react-native-size-matters"
import { Colors } from "./Colors"
import { Fonts } from "./Fonts"

interface ITextRegularProps {
  fontSize?: number
  color?: string
}

export const TextRegular = styled.Text<ITextRegularProps>`
  font-size: ${({ fontSize }) =>
    fontSize ? `${scale(fontSize)}px` : `${scale(16)}px`};
  color: ${({ color }) => (color ? color : Colors.dark.text)};
  font-family: ${Fonts.REGULAR};
`
export const TextSemiBold = styled(TextRegular)`
  font-family: ${Fonts.SEMI_BOLD};
`
export const TextBold = styled(TextRegular)`
  font-family: ${Fonts.BOLD};
`

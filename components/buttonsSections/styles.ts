import { Colors } from "@/constants/Colors"
import { scale } from "react-native-size-matters"
import styled from "styled-components/native"

export const Wrapper = styled.ScrollView``

export const Button = styled.TouchableOpacity<{
  isSelected: boolean
}>`
  height: ${scale(32)}px;
  border-radius: ${scale(56)}px;
  background: ${({ isSelected }) =>
    isSelected ? Colors.dark.tabIconSelected : "transparent"};
  padding-left: ${scale(8)}px;
  padding-right: ${scale(8)}px;
  padding-top: ${scale(2)}px;
`

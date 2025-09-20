import { Colors } from "@/constants/Colors"
import { scale } from "react-native-size-matters"
import styled from "styled-components/native"

export const HomeWrapper = styled.View`
  padding-top: ${scale(48)}px;
  flex: 1;
  background: ${Colors.dark.background};
  /* padding-left: ${scale(16)}px;
  padding-right: ${scale(16)}px; */
`

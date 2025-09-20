import { TextRegular, TextSemiBold } from "@/constants/Typography"
import * as S from "./styles"
import { scale } from "react-native-size-matters"
import { Colors } from "@/constants/Colors"
import { View } from "react-native"

export const ButtonSections = () => {
  return (
    <View style={{ paddingVertical: scale(16) }}>
      <S.Wrapper
        horizontal
        contentContainerStyle={{
          gap: scale(8),
          paddingHorizontal: scale(16),
        }}
      >
        <S.Button isSelected={false}>
          <TextRegular>All</TextRegular>
        </S.Button>
        <S.Button isSelected={true}>
          <TextSemiBold color={Colors.dark.background}>Movies</TextSemiBold>
        </S.Button>
        <S.Button isSelected={false}>
          <TextRegular>TV shows</TextRegular>
        </S.Button>
      </S.Wrapper>
    </View>
  )
}

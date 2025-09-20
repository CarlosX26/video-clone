import { Image } from "react-native"
import * as S from "./styles"
import Logo from "@/assets/images/az_prime_logo.png"
import Avatar from "@/assets/images/avatar.png"
import { scale } from "react-native-size-matters"

export const Header = () => {
  return (
    <S.HeaderWrapper>
      <Image
        style={{
          width: scale(72),
          height: scale(24),
        }}
        resizeMode="contain"
        source={Logo}
      />

      <Image
        style={{
          width: scale(32),
          height: scale(32),
        }}
        source={Avatar}
      />
    </S.HeaderWrapper>
  )
}

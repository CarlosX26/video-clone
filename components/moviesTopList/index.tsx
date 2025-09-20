import * as S from "./styles"
import CoverMan from "@/assets/images/cover_man_from.png"
import CoverDevil from "@/assets/images/cover_devil.png"
import { Spacer } from "../spacer"

export const MoviesTopList = () => {
  return (
    <S.Wrapper>
      <S.Scroll horizontal>
        <S.MovieCard source={CoverMan} />
        <Spacer w={16} />
        <S.MovieCard source={CoverDevil} />
      </S.Scroll>
    </S.Wrapper>
  )
}

import * as S from "./styles"
import CoverCreed from "@/assets/images/cover_creed.png"
import CoverTheTomorrow from "@/assets/images/cover_the_tomorrow.png"
import { Spacer } from "../spacer"

export const MoviesList = () => {
  return (
    <S.Wrapper>
      <S.Scroll horizontal>
        <S.MovieCard source={CoverCreed} />
        <Spacer w={16} />
        <S.MovieCard source={CoverTheTomorrow} />
      </S.Scroll>
    </S.Wrapper>
  )
}

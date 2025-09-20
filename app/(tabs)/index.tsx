import { MoviesList } from "@/components/MoviesList"
import { Banner } from "@/components/banner"
import { ButtonSections } from "@/components/buttonsSections"
import { Header } from "@/components/header"
import { MoviesTopList } from "@/components/moviesTopList"
import { Spacer } from "@/components/spacer"
import { Colors } from "@/constants/Colors"
import { TextSemiBold } from "@/constants/Typography"
import { HomeWrapper } from "@/styles/home"
import { StatusBar } from "expo-status-bar"
import { View } from "react-native"
import { scale } from "react-native-size-matters"
import HomeSVG from "@/assets/icons/home_icon.svg"

export default function HomeScreen() {
  return (
    <>
      <StatusBar style="light" />
      <HomeWrapper>
        <Header />
        <ButtonSections />
        <Banner />

        <Spacer h={16} />

        <View
          style={{
            paddingHorizontal: scale(16),
          }}
        >
          <TextSemiBold>
            <TextSemiBold color={Colors.dark.tint}>Prime</TextSemiBold>-
            Recommended movies
          </TextSemiBold>

          <Spacer h={16} />

          <MoviesList />

          <Spacer h={16} />

          <TextSemiBold>
            <TextSemiBold color={Colors.dark.tint}>Prime</TextSemiBold>- Top 10
            movies in india
          </TextSemiBold>

          <Spacer h={16} />

          <MoviesTopList />
        </View>
      </HomeWrapper>
    </>
  )
}

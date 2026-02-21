import { Grid, GridItem } from "@chakra-ui/react";
import NavBar from "./components/NavBar";
import GameGrid from "./components/GameGrid";
import { useState } from "react";
import type { Genre } from "./hooks/useGenres";
import UrlNavigation from "./components/UrlNavigation";
import PlatformSelector from "./components/PlatformSelector";
import type { Platform } from "./hooks/useGames";

function App() {
  const [selectedGenre, setSelectedGenre] = useState<Genre | null>(null);
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | null>(
    null,
  );

  return (
    <Grid
      templateAreas={{
        base: `"nav" "main" "foot"`,
        lg: `"nav nav" "aside main" "foot foot"`,
      }}
      templateColumns={{
        base: "1fr",
        lg: "15% 1fr",
      }}
    >
      <GridItem area={"nav"}>
        <NavBar />.
      </GridItem>

      <GridItem
        area={"aside"}
        paddingX={5}
        display={{ base: "none", lg: "block" }}
      >
        <UrlNavigation onGenreSelected={setSelectedGenre} />
      </GridItem>

      <GridItem area={"main"}>
        <PlatformSelector
          onselectedPlatform={(platform) => setSelectedPlatform(platform)}
          selectedPlatform={selectedPlatform}
        />
        <GameGrid
          selectedGenre={selectedGenre}
          selectedPlatform={selectedPlatform}
        />
      </GridItem>

      <GridItem area={"foot"}>Foot</GridItem>
    </Grid>
  );
}

export default App;

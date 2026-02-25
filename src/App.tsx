import { Grid, GridItem } from "@chakra-ui/react";
import NavBar from "./components/NavBar";
import GameGrid from "./components/GameGrid";
import { useState } from "react";
import type { Genre } from "./hooks/useGenres";
import UrlNavigation from "./components/UrlNavigation";
import PlatformSelector from "./components/PlatformSelector";
import type { Platform } from "./hooks/useGames";

export interface GameQuery {
  genre: Genre | null;
  platform: Platform | null;
}

function App() {
  const [gameQuery, setGameQuery] = useState<GameQuery>({} as GameQuery);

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
        <UrlNavigation
          onGenreSelected={(genre) => setGameQuery({ ...gameQuery, genre })}
        />
      </GridItem>

      <GridItem area={"main"}>
        <PlatformSelector
          onselectedPlatform={(platform) =>
            setGameQuery({ ...gameQuery, platform })
          }
          selectedPlatform={gameQuery.platform}
        />
        <GameGrid gameQuery={gameQuery} />
      </GridItem>

      <GridItem area={"foot"}>Foot</GridItem>
    </Grid>
  );
}

export default App;

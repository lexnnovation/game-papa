import { Grid, GridItem, Show } from "@chakra-ui/react";

function App() {
  return (
    <Grid
      templateAreas={{
        base: `"nav" "main" "foot"`,
        lg: `"nav nav" "aside main" "foot foot"`,
      }}
    >
      <GridItem area={"nav"} bg={"red"}>
        Nav
      </GridItem>

      <GridItem
        area={"aside"}
        bg={"white"}
        display={{ base: "none", lg: "block" }}
      >
        Aside
      </GridItem>

      <GridItem area={"main"} bg={"green"}>
        Main
      </GridItem>
      <GridItem area={"foot"} bg={"yellow"}>
        Foot
      </GridItem>
    </Grid>
  );
}

export default App;

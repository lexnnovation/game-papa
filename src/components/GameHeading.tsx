import type { GameQuery } from "@/App";
import { Heading } from "@chakra-ui/react";

interface Props {
  gameQuery: GameQuery;
}

const GameHeading = ({ gameQuery }: Props) => {
  const heading = ` ${gameQuery.genre?.name || ""} Games ${gameQuery.platform?.name ? "on " + gameQuery.platform.name : ""}`;
  return (
    <Heading as={"h1"} size='7xl' marginBottom={3}>
      {heading}
    </Heading>
  );
};

export default GameHeading;

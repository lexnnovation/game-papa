import { HStack, Image, Text } from "@chakra-ui/react";
import logo from "../assets/game-papa-logo.png";
import { ColorModeButton } from "@/components/ui/color-mode";
import SearchGames from "./SearchGames";

const NavBar = () => {
  return (
    <HStack padding={3}>
      <Image src={logo} boxSize='60px' />
      <SearchGames />
      <ColorModeButton px={6} />
    </HStack>
  );
};

export default NavBar;

import { HStack, Image, Text } from "@chakra-ui/react";
import logo from "../assets/game-papa-logo.png";

const NavBar = () => {
  return (
    <HStack>
      <Image src={logo} boxSize='60px' />
      <Text>Game Papa</Text>
    </HStack>
  );
};

export default NavBar;

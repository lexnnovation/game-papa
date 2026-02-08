import { HStack, Image, Text } from "@chakra-ui/react";
import logo from "../assets/game-papa-logo.png";
import { ColorModeButton } from "@/components/ui/color-mode";

const NavBar = () => {
  return (
    <HStack justifyContent={"space-between"} padding={3}>
      <Image src={logo} boxSize='60px' />
      <Text>Game Papa</Text>
      <ColorModeButton px={6} />
    </HStack>
  );
};

export default NavBar;

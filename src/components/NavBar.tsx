import { HStack, Image } from "@chakra-ui/react";
import logo from "../assets/game-papa-logo.png";
import { ColorModeButton } from "@/components/ui/color-mode";
import SearchGames from "./SearchGames";

interface Props {
  onSearch: (searchText: string) => void;
}
const NavBar = ({ onSearch }: Props) => {
  return (
    <HStack padding={3} gap={30} justifyContent={"space-between"}>
      <Image src={logo} boxSize='60px' />
      <SearchGames onSearch={onSearch} />
      <ColorModeButton px={6} />
    </HStack>
  );
};

export default NavBar;

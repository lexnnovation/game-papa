import type { Game } from "@/hooks/useGames";
import { Card, Heading, Image, Text } from "@chakra-ui/react";
import PlatformIcon from "./PlatformIcon";

interface Props {
  game: Game;
}
const GameCard = ({ game }: Props) => {
  return (
    <Card.Root borderRadius={20} overflow='hidden'>
      <Image src={game.background_image} />
      <Card.Body>
        <Heading fontSize='lg'>{game.name}</Heading>
        <PlatformIcon
          platforms={game.parent_platforms.map((platform) => platform.platform)}
        />
        <Text></Text>
      </Card.Body>
    </Card.Root>
  );
};

export default GameCard;

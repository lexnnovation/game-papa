import type { Game } from "@/hooks/useGames";
import { Card, Heading, Image, Text } from "@chakra-ui/react";

interface Props {
  game: Game;
}
const GameCard = ({ game }: Props) => {
  return (
    <Card.Root borderRadius={20} overflow='hidden'>
      <Image src={game.background_image} />
      <Card.Body>
        <Heading fontSize='lg'>{game.name}</Heading>
        <Text></Text>
      </Card.Body>
    </Card.Root>
  );
};

export default GameCard;

import type { Game } from "@/hooks/useGames";
import { Card, Heading, HStack, Image } from "@chakra-ui/react";
import PlatformIcon from "./PlatformIcon";
import CriticScore from "./CriticScore";
import CroppedimageUrl from "@/services/image-url";

interface Props {
  game: Game;
}
const GameCard = ({ game }: Props) => {
  return (
    <Card.Root width={"400px"} borderRadius={20} overflow='hidden'>
      <Image src={CroppedimageUrl(game.background_image)} />
      <Card.Body>
        <Heading fontSize='lg'>{game.name}</Heading>
        <HStack justifyContent='space-between'>
          <PlatformIcon
            platforms={game.parent_platforms.map(
              (platform) => platform.platform,
            )}
          />
          <CriticScore score={game.metacritic} />
        </HStack>
      </Card.Body>
    </Card.Root>
  );
};

export default GameCard;

import type { Genre } from "@/hooks/useGenres";
import useGenres from "@/hooks/useGenres";
import CroppedimageUrl from "@/services/image-url";
import { Box, Button, HStack, Image, Spinner, Stack } from "@chakra-ui/react";
import logo from "../assets/game-papa-logo.png";

interface Props {
  onSelectGenre: (genre: Genre | null) => void;
  selectedGenre?: Genre | null;
}

const GenreList = ({ onSelectGenre, selectedGenre }: Props) => {
  const { data, isLoading, error } = useGenres();

  return (
    <>
      {error && (
        <Box textAlign='center'>
          <Spinner size='lg' />
        </Box>
      )}
      <Box textAlign='center'>{isLoading && <Spinner size='lg' />}</Box>
      <Stack as={"ul"} gap={5} marginTop={10}>
        <Box mb={5}>
          <HStack minW={0}>
            <Image
              boxSize={"35px"}
              borderRadius={8}
              src={logo}
              alt={"Game Papa Logo"}
            />
            <Button
              onClick={() => onSelectGenre(null)} // Pass null to indicate "All Genres"
              variant='ghost'
              fontSize={"xl"}
              fontWeight={selectedGenre === null ? "bold" : "normal"}
              color={selectedGenre === null ? "white:500" : "gray.500"}
              minW={0}
              flex='1'
              textAlign='left'
              justifyContent='flex-start'
            >
              All Genres
            </Button>
          </HStack>
        </Box>
      </Stack>

      <Stack as={"ul"} gap={2}>
        {data.map((genre) => (
          <Box as={"li"} key={genre.id}>
            <HStack minW={0}>
              <Image
                boxSize={"32px"}
                borderRadius={8}
                src={CroppedimageUrl(genre.image_background)}
                alt={genre.name}
              />
              <Button
                onClick={() => onSelectGenre(genre)}
                variant='ghost'
                whiteSpace='normal'
                fontSize={"lg"}
                fontWeight={genre.id === selectedGenre?.id ? "bold" : "normal"}
                color={
                  genre.id === selectedGenre?.id ? "white:500" : "gray.500"
                }
                minW={0}
                flex='1'
                textAlign='left'
                justifyContent='flex-start'
                objectFit='cover'
              >
                {genre.name}
              </Button>
            </HStack>
          </Box>
        ))}
      </Stack>
    </>
  );
};

export default GenreList;

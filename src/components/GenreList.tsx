import type { Genre } from "@/hooks/useGenres";
import useGenres from "@/hooks/useGenres";
import CroppedimageUrl from "@/services/image-url";
import { Box, Button, HStack, Image, Spinner, Stack } from "@chakra-ui/react";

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

      <Box mb={5}>
        <Button
          onClick={() => onSelectGenre(null)} // Pass null to indicate "All Genres"
          variant='plain'
          fontSize={"lg"}
          fontWeight={selectedGenre === null ? "bold" : "normal"}
          color={selectedGenre === null ? "white.500" : "gray.500"}
          _hover={{ textDecoration: "underline" }}
        >
          All Genres
        </Button>
      </Box>
      <Stack as={"ul"} gap={5}>
        {data.map((genre) => (
          <Box as={"li"} key={genre.id}>
            <HStack>
              <Image
                boxSize={"35px"}
                borderRadius={8}
                src={CroppedimageUrl(genre.image_background)}
                alt={genre.name}
              />
              <Button
                onClick={() => onSelectGenre(genre)}
                variant='plain'
                fontSize={"lg"}
                _hover={{ textDecoration: "underline" }}
                fontWeight={genre.id === selectedGenre?.id ? "bold" : "normal"}
                color={
                  genre.id === selectedGenre?.id ? "white.500" : "gray.500"
                }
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

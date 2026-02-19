import type { Genre } from "@/hooks/useGenres";
import useGenres from "@/hooks/useGenres";
import CroppedimageUrl from "@/services/image-url";
import { Box, Button, HStack, Image, Spinner, Stack } from "@chakra-ui/react";

interface Props {
  onSelectGenre: (genre: Genre) => void;
}

const GenreList = ({ onSelectGenre }: Props) => {
  const { data, isLoading, error } = useGenres();

  return (
    <>
      {error && (
        <Box textAlign='center'>
          <Spinner size='lg' />
        </Box>
      )}
      <Box textAlign='center'>{isLoading && <Spinner size='lg' />}</Box>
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

import useGenres from "@/hooks/useGenres";
import CroppedimageUrl from "@/services/image-url";
import { Box, HStack, Image, Spinner, Stack, Text } from "@chakra-ui/react";

const GenreList = () => {
  const { data, isLoading, error } = useGenres();

  return (
    <>
      {error && (
        <Box textAlign='center'>
          <Spinner size='lg' />
        </Box>
      )}
      <Box textAlign='center'>{isLoading && <Spinner size='lg' />}</Box>
      <Stack as={"ul"} gap={"10px"}>
        {data.map((genre) => (
          <Box as={"li"} key={genre.id} paddingY={"10px"}>
            <HStack>
              <Image
                boxSize={"35px"}
                borderRadius={8}
                src={CroppedimageUrl(genre.image_background)}
                alt={genre.name}
              />
              <Text fontSize={"md"}>{genre.name}</Text>
            </HStack>
          </Box>
        ))}
      </Stack>
    </>
  );
};

export default GenreList;

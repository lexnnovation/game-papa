import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import type { Genre } from "@/hooks/useGenres";
import GenreList from "./GenreList";
import useGenres from "@/hooks/useGenres";
import { Spinner } from "@chakra-ui/react";

interface Props {
  onGenreSelected: (genre: Genre | null) => void;
}

const UrlNavigation = ({ onGenreSelected }: Props) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { data: genres, isLoading, error } = useGenres();
  const [selectedGenre, setSelectedGenre] = useState<Genre | null>(null);

  // On page load, read the genre from URL
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const genreId = params.get("genre");
    if (genreId && genres.length > 0) {
      const genre = genres.find((g) => g.id === +genreId);
      if (genre) {
        setSelectedGenre(genre);
        onGenreSelected(genre);
      }
    }
  }, [location.search, genres]);

  const handleSelectGenre = (genre: Genre | null) => {
    setSelectedGenre(genre);
    navigate(`/?genre=${genre ? genre.id : 0}`, { replace: true }); // update URL
    onGenreSelected(genre); // notify App
  };

  if (isLoading) return;
  if (error) return;

  return (
    <GenreList
      selectedGenre={selectedGenre}
      onSelectGenre={handleSelectGenre}
    />
  );
};

export default UrlNavigation;

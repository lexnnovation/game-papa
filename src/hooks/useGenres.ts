// import { data } from "react-router-dom";
// import useData from "./useData";

import genres from "@/data/genres";

export interface Genre {
  id: number;
  name: string;
  image_background: string;
}

const useGenres = () => {
  // // Fetces genres dynamically from API
  //   return useData<Genre>("/genres");

  // Fetces genres from static object in data/genre.ts file
  return { data: genres, isLoading: false, error: null } as const;
};

export default useGenres;

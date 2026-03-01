// import useData from "./useData";
import platforms from "@/data/platforms";

export interface Platform {
  id: number;
  name: string;
  slug: string;
}

const usePlatforms = () => {
  // // Fetces genres dynamically from API
  //   useData<Platform>("/platforms/lists/parents");

  // Fetces genres from static object in data/genre.ts file
  return { data: platforms, error: null } as const;
};

export default usePlatforms;

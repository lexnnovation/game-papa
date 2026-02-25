import { Input, InputGroup } from "@chakra-ui/react";
import { BiSearchAlt, BiSolidSearch } from "react-icons/bi";
import { BsSearch, BsSearchHeart } from "react-icons/bs";

const SearchGames = () => {
  return (
    <InputGroup startElement={<BiSearchAlt size={15} />}>
      <Input placeholder='Search Games...' variant='subtle' borderRadius={20} />
    </InputGroup>
  );
};

export default SearchGames;

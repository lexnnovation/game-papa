import { Input, InputGroup } from "@chakra-ui/react";
import { BiSearchAlt } from "react-icons/bi";

const SearchGames = () => {
  return (
    <InputGroup startElement={<BiSearchAlt size={15} />}>
      <Input placeholder='Search Games...' variant='subtle' borderRadius={20} />
    </InputGroup>
  );
};

export default SearchGames;

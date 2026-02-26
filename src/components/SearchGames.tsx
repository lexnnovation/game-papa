import { Input, InputGroup } from "@chakra-ui/react";
import { useRef } from "react";
import { BiSearchAlt } from "react-icons/bi";

interface Props {
  onSearch: (searchText: string) => void;
}

const SearchGames = ({ onSearch }: Props) => {
  const ref = useRef<HTMLInputElement>(null);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        ref.current && onSearch(ref.current?.value || "");
      }}
    >
      <InputGroup startElement={<BiSearchAlt size={15} />}>
        <Input
          placeholder='Search your favourite Games...'
          variant='subtle'
          borderRadius={20}
          ref={ref}
        />
      </InputGroup>
    </form>
  );
};

export default SearchGames;

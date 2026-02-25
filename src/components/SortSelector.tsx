import { Button, Menu } from "@chakra-ui/react";
import { BsChevronDown } from "react-icons/bs";

const SortSelector = () => {
  return (
    <>
      <Menu.Root>
        <Menu.Trigger asChild>
          <Button
            marginX={5}
            _focusVisible={{
              outline: "none",
              boxShadow: "0 0 0 2px",
            }}
            borderRadius={10}
          >
            Order By Relevance <BsChevronDown />
          </Button>
        </Menu.Trigger>

        <Menu.Positioner>
          <Menu.Content>
            <Menu.Item key={0} value='relevance'>
              All Platforms
            </Menu.Item>
            <Menu.Item key={0} value='relevance'>
              All 1
            </Menu.Item>
            <Menu.Item key={0} value='relevance'>
              All 2
            </Menu.Item>
          </Menu.Content>
        </Menu.Positioner>
      </Menu.Root>
    </>
  );
};

export default SortSelector;

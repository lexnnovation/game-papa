import { Button, Menu } from "@chakra-ui/react";
import { BsChevronDown } from "react-icons/bs";

interface Props {
  onselectedSortOrder: (sortOrder: string) => void;
  sortOrder: string;
}

const SortSelector = ({ onselectedSortOrder, sortOrder }: Props) => {
  const sortOrders = [
    { value: "", label: "Relevance" },
    { value: "name", label: "Name" },
    { value: "-released", label: "Release Date" },
    { value: "-added", label: "Added" },
    { value: "-created", label: "Created" },
    { value: "-updated", label: "Updated" },
    { value: "rating", label: "Rating" },
  ];

  const currentSortOrder = sortOrders.find(
    (order) => order.value === sortOrder,
  );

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
            Order By {currentSortOrder?.label || "Relevance"} <BsChevronDown />
          </Button>
        </Menu.Trigger>

        <Menu.Positioner>
          <Menu.Content>
            {sortOrders.map((order) => (
              <Menu.Item
                onClick={() => onselectedSortOrder(order.value)}
                key={order.value}
                value={order.value}
              >
                {order.label}
              </Menu.Item>
            ))}
          </Menu.Content>
        </Menu.Positioner>
      </Menu.Root>
    </>
  );
};

export default SortSelector;

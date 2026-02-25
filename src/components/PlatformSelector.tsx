import type { Platform } from "@/hooks/useGames";
import usePlatforms from "@/hooks/usePlatforms";
import { Button, Menu } from "@chakra-ui/react";
import { BsChevronDown } from "react-icons/bs";

interface Props {
  onselectedPlatform: (platform: Platform) => void;
  selectedPlatform?: Platform | null;
}

const PlatformSelector = ({ onselectedPlatform, selectedPlatform }: Props) => {
  const { data, error } = usePlatforms();
  if (error) return null;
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
            {selectedPlatform?.name ?? "All Platforms"} <BsChevronDown />
          </Button>
        </Menu.Trigger>

        <Menu.Positioner>
          <Menu.Content>
            <Menu.Item
              key={0}
              value='all'
              onClick={() => onselectedPlatform(null as unknown as Platform)}
            >
              All Platforms
            </Menu.Item>
            {data.map((platform) => (
              <Menu.Item
                key={platform.id}
                value={platform.slug}
                onClick={() => onselectedPlatform(platform)}
              >
                {platform.name}
              </Menu.Item>
            ))}
          </Menu.Content>
        </Menu.Positioner>
      </Menu.Root>
    </>
  );
};

export default PlatformSelector;

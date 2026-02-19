import {
  FaWindows,
  FaPlaystation,
  FaXbox,
  FaApple,
  FaAndroid,
  FaLinux,
} from "react-icons/fa";
import { MdPhoneIphone } from "react-icons/md";
import { SiNintendoswitch } from "react-icons/si";
import { BsGlobe } from "react-icons/bs";
import type { Platform } from "@/hooks/useGames";
import { HStack, Icon } from "@chakra-ui/react";
import type { IconType } from "react-icons";

interface Props {
  platforms: Platform[];
}
const PlatformIcon = ({ platforms }: Props) => {
  const IconMap: { [key: string]: IconType } = {
    playstation: FaPlaystation,
    xbox: FaXbox,
    nintendo: SiNintendoswitch,
    ios: MdPhoneIphone,
    android: FaAndroid,
    pc: FaWindows,
    mac: FaApple,
    linux: FaLinux,
    web: BsGlobe,
  };

  return (
    <HStack gap={1} marginY={1}>
      {platforms.map((platform) => {
        const PlatformIconComponent = IconMap[platform.slug];
        if (!PlatformIconComponent) return null; // skip unknown platforms
        return (
          <Icon
            key={platform.id}
            as={IconMap[platform.slug]}
            color={"gray.500"}
          />
        );
      })}
    </HStack>
  );
};

export default PlatformIcon;

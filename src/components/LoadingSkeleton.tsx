import { Card, Skeleton, SkeletonText } from "@chakra-ui/react";

const LoadingSkeleton = () => {
  return (
    <Card.Root width={"400px"} borderRadius={20} overflow='hidden'>
      <Skeleton height='270px' />
      <Card.Body>
        <SkeletonText noOfLines={2} gap='4' />
      </Card.Body>
    </Card.Root>
  );
};

export default LoadingSkeleton;

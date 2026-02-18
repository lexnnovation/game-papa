import { Card, Skeleton, SkeletonText } from "@chakra-ui/react";

const LoadingSkeleton = () => {
  return (
    <Card.Root>
      <Skeleton height='250px' />
      <Card.Body>
        <SkeletonText noOfLines={2} gap='4' />
      </Card.Body>
    </Card.Root>
  );
};

export default LoadingSkeleton;

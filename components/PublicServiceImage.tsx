
import Image from "next/image";
import { isOptimizablePublicImage } from "@/lib/public-service-image";

type BaseProps = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  priority?: boolean;
};

type PublicServiceImageProps = BaseProps &
  (
    | { layout?: "fill"; width?: never; height?: never }
    | { layout: "intrinsic"; width: number; height: number }
  );

export function PublicServiceImage(props: PublicServiceImageProps) {
  const imageLayout =
    props.layout === "intrinsic"
      ? { width: props.width, height: props.height }
      : { fill: true as const };

  return (
    <Image
      src={props.src}
      alt={props.alt}
      sizes={props.sizes}
      priority={props.priority}
      unoptimized={!isOptimizablePublicImage(props.src)}
      className={props.className}
      {...imageLayout}
    />
  );
}

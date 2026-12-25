import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
};

/** A round, top-down plate of food. */
export function Plate({ src, alt, sizes, className = "" }: Props) {
  return (
    <div
      className={`relative aspect-square overflow-hidden rounded-full ${className}`}
    >
      <Image src={src} alt={alt} fill sizes={sizes} className="object-cover" preload={true} />
    </div>
  );
}

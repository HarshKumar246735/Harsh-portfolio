import Image from "next/image";

/* A picture without a background. It is decoration: the text next to it always
   says the same, so it has no name of its own. */
export default function Picture({ src, className, sizes = "160px" }) {
  return (
    <Image src={src} alt="" width={256} height={256} sizes={sizes} className={className} />
  );
}

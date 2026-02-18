import Image from "next/image";

export function Logo({
  size = 28,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  return (
    <Image
      src="/clubrella-logo.png"
      alt="Clubrella"
      width={size}
      height={size}
      priority
      className={className}
    />
  );
}

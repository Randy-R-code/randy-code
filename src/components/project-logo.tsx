import Image from "next/image";

interface ProjectLogoProps {
  logo: { src: string; alt: string; padded?: boolean };
  size: number;
  color: string;
}

/**
 * App icons (Liflow, Flonexa…) already ship their own rounded tile and fill
 * the frame; a bare symbol (`padded`, e.g. InfraLens) sits on a tinted tile
 * instead. The hairline ring keeps dark icons readable on the dark cards.
 */
export function ProjectLogo({ logo, size, color }: ProjectLogoProps) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center overflow-hidden ring-1 ring-white/10"
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.22),
        backgroundColor: logo.padded ? `${color}14` : undefined,
      }}
    >
      <Image
        src={logo.src}
        alt={logo.alt}
        width={size * 2}
        height={size * 2}
        className={logo.padded ? "h-3/4 w-3/4 object-contain" : "h-full w-full"}
      />
    </span>
  );
}

/** Same footprint as `ProjectLogo`, for entries that only have an icon. */
export function IconTile({
  size,
  color,
  children,
}: {
  size: number;
  color: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center ring-1 ring-white/10"
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.22),
        backgroundColor: `${color}14`,
      }}
    >
      {children}
    </span>
  );
}

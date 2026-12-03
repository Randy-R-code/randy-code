import Image from "next/image";

export function ScreenshotRail({
  shots,
  label,
  width = 540,
  height = 1050,
}: {
  shots: { src: string; alt: string; width?: number; height?: number }[];
  label: string;
  width?: number;
  height?: number;
}) {
  return (
    <ul
      className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 min-[1072px]:mx-0 min-[1072px]:px-0"
      aria-label={label}
    >
      {shots.map((shot) => {
        const w = shot.width ?? width;
        const h = shot.height ?? height;
        return (
          <li
            key={shot.src}
            className={`shrink-0 snap-start ${w > h ? "w-[85%] sm:w-120" : "w-56 sm:w-64"}`}
          >
            <Image
              src={shot.src}
              alt={shot.alt}
              width={w}
              height={h}
              className="h-auto w-full rounded-2xl border"
              style={{ borderColor: "var(--border-subtle)" }}
            />
          </li>
        );
      })}
    </ul>
  );
}

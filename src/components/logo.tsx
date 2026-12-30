const SRC = {
  "mark-red": "/icc/icc-mark-red.png",
  "mark-white": "/icc/icc-mark-white.png",
  "full-red": "/icc/icc-full-red.png",
  "full-white": "/icc/icc-full-white.png",
} as const;

export type LogoName = keyof typeof SRC;

const ALT = "Logo ICC, Istanbul Carsi Carpentry, PVC & Aluminium";

export function Logo({
  name,
  className,
  alt = ALT,
}: {
  name: LogoName;
  className?: string;
  alt?: string;
}) {
  return (
    <img
      src={SRC[name]}
      alt={alt}
      draggable={false}
      className={className ? `object-contain ${className}` : "object-contain"}
    />
  );
}

interface GradientMeshProps {
  heightClassName?: string;
}

export default function GradientMesh({
  heightClassName = "h-[420px] md:h-[560px]",
}: GradientMeshProps) {
  return (
    <div
      className={`pointer-events-none absolute inset-x-0 top-0 -z-10 w-full overflow-hidden ${heightClassName}`}
    >
      <svg
        viewBox="0 0 1600 600"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full"
      >
        <defs>
          <filter id="mesh-blur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="120" />
          </filter>
        </defs>
        <rect width="1600" height="600" fill="#f8f5ee" />
        <g filter="url(#mesh-blur)">
          <ellipse cx="180" cy="120" rx="320" ry="240" fill="#fbead9" opacity="0.9" />
          <ellipse cx="560" cy="320" rx="320" ry="240" fill="#6fa88f" opacity="0.3" />
          <ellipse cx="960" cy="90" rx="340" ry="260" fill="#ff8a3d" opacity="0.35" />
          <ellipse cx="1350" cy="300" rx="320" ry="250" fill="#ffb37a" opacity="0.4" />
          <ellipse cx="1560" cy="80" rx="260" ry="220" fill="#2f5d50" opacity="0.18" />
        </g>
      </svg>
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-canvas" />
    </div>
  );
}

export function OrnamentDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`}>
      <svg
        width="120"
        height="24"
        viewBox="0 0 120 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-primary/40"
        aria-hidden="true"
      >
        <path
          d="M0 12h40c4 0 6-4 8-8s4-4 8 0 4 8 8 8h40"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
        />
        <path
          d="M0 12h40c4 0 6 4 8 8s4 4 8 0 4-8 8-8h40"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
        />
      </svg>
      <div className="h-2 w-2 rotate-45 border border-primary/40" />
      <svg
        width="120"
        height="24"
        viewBox="0 0 120 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-primary/40"
        aria-hidden="true"
      >
        <path
          d="M120 12h-40c-4 0-6-4-8-8s-4-4-8 0-4 8-8 8H0"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
        />
        <path
          d="M120 12h-40c-4 0-6 4-8 8s-4 4-8 0-4-8-8-8H0"
          stroke="currentColor"
          strokeWidth="1"
          fill="none"
        />
      </svg>
    </div>
  )
}

export function CornerOrnament({
  className = "",
  position = "top-left",
}: {
  className?: string
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right"
}) {
  const rotations: Record<string, string> = {
    "top-left": "rotate-0",
    "top-right": "rotate-90",
    "bottom-right": "rotate-180",
    "bottom-left": "-rotate-90",
  }

  return (
    <svg
      width="80"
      height="80"
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`text-primary/25 ${rotations[position]} ${className}`}
      aria-hidden="true"
    >
      <path
        d="M0 0c0 20 10 35 25 45s35 15 55 15"
        stroke="currentColor"
        strokeWidth="1"
        fill="none"
      />
      <path
        d="M0 0c0 15 8 28 20 38s28 14 45 14"
        stroke="currentColor"
        strokeWidth="1"
        fill="none"
      />
      <path
        d="M0 0c0 10 5 20 15 28s22 12 35 12"
        stroke="currentColor"
        strokeWidth="1"
        fill="none"
      />
      <circle cx="4" cy="4" r="2" fill="currentColor" />
    </svg>
  )
}

export function FrameBorder({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <CornerOrnament position="top-left" className="absolute -left-2 -top-2" />
      <CornerOrnament position="top-right" className="absolute -right-2 -top-2" />
      <CornerOrnament position="bottom-left" className="absolute -bottom-2 -left-2" />
      <CornerOrnament position="bottom-right" className="absolute -bottom-2 -right-2" />
      <div className="border border-primary/15 p-8 md:p-12">
        {children}
      </div>
    </div>
  )
}

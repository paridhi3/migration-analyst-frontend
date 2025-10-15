"use client"

type StarsProps = {
  value: number // 0..5
  label?: string
}

export function Stars({ value = 0, label }: StarsProps) {
  return (
    <div className="flex items-center gap-2">
      <div className="inline-flex" aria-label={label ?? "rating"}>
        {[0, 1, 2, 3, 4].map((i) => (
          <svg
            key={i}
            viewBox="0 0 20 20"
            className={`size-5 ${i < value ? "text-primary" : "text-muted-foreground/40"}`}
            aria-hidden="true"
          >
            <path
              fill="currentColor"
              d="M10 1.5l2.6 5.27 5.82.85-4.21 4.1.99 5.78L10 14.96l-5.2 2.74.99-5.78L1.58 7.62l5.82-.85L10 1.5z"
            />
          </svg>
        ))}
      </div>
      {label ? <span className="text-sm text-muted-foreground">{label}</span> : null}
    </div>
  )
}

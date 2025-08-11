import Link from 'next/link';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2 text-lg font-semibold", className)}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 180 50"
        className="h-12 w-auto"
        fill="currentColor"
      >
        <style>
          {`
            .yeldev-text {
              font-family: Arial, sans-serif;
              font-size: 28px;
              font-weight: bold;
              fill: hsl(var(--foreground));
            }
            .webdev-text {
              font-family: monospace;
              font-size: 14px;
              fill: hsl(var(--accent));
            }
            .icon-path {
              stroke: hsl(var(--accent));
              stroke-width: 4;
              fill: none;
              stroke-linecap: round;
              stroke-linejoin: round;
            }
          `}
        </style>
        <text x="10" y="30" className="yeldev-text">
          yeldev
        </text>
        <text x="35" y="48" className="webdev-text">
          &lt;Web Dev&gt;
        </text>
        <path d="M110 8 L122 8 L122 20" className="icon-path" />
        <path d="M118 14 L130 14 L130 26" className="icon-path" />
      </svg>
    </Link>
  );
}

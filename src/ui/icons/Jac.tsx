import type { SVGProps } from "react";
import { cn } from "@/ui/cn";

/**
 * The JAC mark: a jack, from the site icon. Drawn in the page's ink, not
 * the colour of the link it sits in, as the other projects' icons keep
 * their own colours.
 */
const Jac = ({ className, ...props }: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 32 32"
    fill="currentColor"
    className={cn("text-foreground", className)}
    {...props}
  >
    <g stroke="currentColor" strokeWidth="0" strokeLinejoin="round">
      <path strokeWidth="0.8" d="M14.9 13.4 L17.1 13.4 L16.6 6.6 L15.4 6.6 Z" />
      <path strokeWidth="0.8" d="M14.9 19.2 L17.1 19.2 L16.6 25.4 L15.4 25.4 Z" />
      <path strokeWidth="0.8" d="M12.2 15.4 L12.2 18.2 L6.8 17.8 L6.8 16.6 Z" />
      <path strokeWidth="0.8" d="M19.8 14.4 L19.8 17.2 L25.2 16 L25.2 14.8 Z" />
      <ellipse cx="16" cy="16.3" rx="5.5" ry="2.7" transform="rotate(-6 16 16.3)" />
      <ellipse cx="16" cy="16.2" rx="2.7" ry="3.5" />
      <circle cx="16" cy="4.4" r="2.8" />
      <circle cx="16" cy="27.6" r="2.8" />
      <circle cx="4.6" cy="17.2" r="2.8" />
      <circle cx="27.4" cy="15.4" r="2.8" />
    </g>
  </svg>
);

export default Jac;

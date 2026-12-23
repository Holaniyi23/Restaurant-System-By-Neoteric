import * as React from "react";
import { cn } from "@/utils/helpers";

export interface SeparatorProps extends React.HTMLAttributes<HTMLHRElement> {
  orientation?: "horizontal" | "vertical";
  decorative?: boolean;
}

export function Separator({ className, orientation = "horizontal", decorative = true, ...props }: SeparatorProps) {
  return (
    <hr
      className={cn(
        "shrink-0 border-gray-200",
        orientation === "horizontal" ? "w-full h-[1px]" : "h-full w-[1px]",
        className
      )}
      aria-hidden={decorative}
      {...props}
    />
  );
}

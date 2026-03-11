import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center px-3 py-1 text-xs font-semibold tracking-widest uppercase transition-colors",
  {
    variants: {
      variant: {
        default: "bg-[#1C1B18] text-[#FAFAF7]",
        secondary: "bg-[#E8E4DC] text-[#1C1B18]",
        outline: "border border-[#1C1B18] text-[#1C1B18]",
        gold: "bg-[#C9A96E] text-white",
        "gold-outline": "border border-[#C9A96E] text-[#C9A96E]",
        destructive: "bg-red-100 text-red-700",
        new: "bg-[#1C1B18] text-[#C9A96E]",
        sale: "bg-red-600 text-white",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}

export { Badge, badgeVariants };

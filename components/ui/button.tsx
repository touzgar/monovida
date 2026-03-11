import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold tracking-wider uppercase transition-all duration-300 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-[#1C1B18] text-[#FAFAF7] hover:bg-[#2E2D29] shadow-sm",
        destructive:
          "bg-red-600 text-white hover:bg-red-700 shadow-sm",
        outline:
          "border border-[#1C1B18] bg-transparent text-[#1C1B18] hover:bg-[#1C1B18] hover:text-[#FAFAF7]",
        ghost:
          "text-[#1C1B18] hover:bg-[#E8E4DC]",
        link: "text-[#C9A96E] underline-offset-4 hover:underline",
        gold:
          "bg-[#C9A96E] text-white hover:bg-[#B8924A] shadow-sm",
        "gold-outline":
          "border border-[#C9A96E] text-[#C9A96E] hover:bg-[#C9A96E] hover:text-white",
        light:
          "bg-[#FAFAF7] text-[#1C1B18] hover:bg-[#E8E4DC]",
        "light-outline":
          "border border-white/40 text-white hover:border-white hover:bg-white/10",
      },
      size: {
        default: "h-11 px-8 py-2",
        sm: "h-9 px-5 py-2 text-xs",
        lg: "h-14 px-10 py-2 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };

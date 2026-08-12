import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "focus-ring inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-sm font-display uppercase tracking-wide transition-all duration-200 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-electric text-[#06090b] hover:bg-electric-bright active:scale-[0.98] shadow-[0_0_0_0_rgba(41,169,224,0)] hover:shadow-[0_0_24px_-2px_var(--color-electric)]",
        ember:
          "bg-ember text-[#1a0f00] hover:bg-ember-bright active:scale-[0.98] hover:shadow-[0_0_24px_-2px_var(--color-ember)]",
        outline:
          "border-2 border-line text-ink hover:border-electric hover:text-electric bg-transparent",
        ghost: "text-ink hover:text-electric bg-transparent",
        inverse: "bg-ink text-void hover:opacity-90",
      },
      size: {
        sm: "h-9 px-4 text-xs",
        md: "h-12 px-6 text-sm",
        lg: "h-14 px-8 text-base",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };

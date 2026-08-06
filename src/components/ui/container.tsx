import { cn } from "@/lib/utils"
import { cva, type VariantProps } from "class-variance-authority"

const containerVariants = cva("mx-auto px-6 md:px-12 lg:px-24", {
  variants: {
    width: {
      default: "max-w-screen-2xl",
      narrow: "max-w-screen-lg",
      wide: "max-w-screen-3xl",
      full: "max-w-full",
    },
    spacing: {
      default: "",
      loose: "px-12 md:px-20 lg:px-32",
    },
  },
  defaultVariants: {
    width: "default",
    spacing: "default",
  },
})

interface ContainerProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof containerVariants> {}

export function Container({
  className,
  width,
  spacing,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(containerVariants({ width, spacing }), className)}
      {...props}
    />
  )
}
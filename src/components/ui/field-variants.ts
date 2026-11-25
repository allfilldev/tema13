import { cva, type VariantProps } from "class-variance-authority"

const fieldVariants = cva("", {
  variants: {
    variant: {
      default: "",
      theme:
        "w-full rounded-none border-transparent bg-white px-[30px] py-0 text-base text-foreground placeholder:text-foreground focus-visible:border-primary focus-visible:ring-0 aria-invalid:border-error aria-invalid:ring-0 data-placeholder:text-foreground md:text-base dark:bg-white dark:hover:bg-white",
      bordered:
        "w-full rounded-none border-border bg-white py-0 pl-[25px] text-base placeholder:text-foreground focus-visible:ring-0 md:text-base dark:bg-white",
      light:
        "rounded-[4px] border-white/30 bg-transparent px-[30px] py-0 text-base text-white placeholder:text-light focus-visible:border-primary focus-visible:ring-0 disabled:bg-transparent disabled:opacity-60 dark:bg-transparent dark:disabled:bg-transparent",
      pill: "rounded-full border-2 border-primary bg-transparent py-0 pl-[30px] text-lg text-white placeholder:text-white focus-visible:border-primary focus-visible:ring-0 md:text-lg dark:bg-transparent",
    },
    size: {
      default: "",
      th: "h-[60px]",
      lg: "h-[70px]",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "default",
  },
})

type FieldVariantProps = VariantProps<typeof fieldVariants>

export { fieldVariants, type FieldVariantProps }

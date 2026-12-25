import Link from "next/link";
import type { ComponentProps } from "react";

const looks = {
  cream: "bg-cream text-cocoa hover:bg-white",
  orange: "bg-orange text-cocoa hover:bg-butter",
  cocoa: "bg-cocoa text-cream hover:bg-orange-deep",
};

const sizes = {
  sm: "px-5 py-2.5 text-base",
  lg: "px-8 py-4 text-xl",
};

export function buttonClass(
  look: keyof typeof looks = "cream",
  size: keyof typeof sizes = "lg",
) {
  return `inline-flex shrink-0 cursor-pointer items-center justify-center rounded-full font-semibold leading-none transition-colors duration-200 active:scale-[0.98] disabled:cursor-wait disabled:opacity-60 ${looks[look]} ${sizes[size]}`;
}

type Props = ComponentProps<typeof Link> & {
  look?: keyof typeof looks;
  size?: keyof typeof sizes;
};

export function ButtonLink({ look, size, className = "", ...props }: Props) {
  return (
    <Link className={`${buttonClass(look, size)} ${className}`} {...props} />
  );
}

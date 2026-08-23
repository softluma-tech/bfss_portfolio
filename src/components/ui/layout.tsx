import { cn } from "@/lib/cn";

/**
 * Container — Consistent max-width + horizontal padding wrapper.
 *
 * Padding: 16px mobile → 24px tablet → 32px desktop
 * Max-width: 1280px centered
 */
interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
}

export function Container({
  children,
  className,
  as: Tag = "div",
}: ContainerProps) {
  return (
    <Tag
      className={cn(
        "w-full max-w-[1280px] mx-auto px-4 md:px-6 lg:px-8",
        className
      )}
    >
      {children}
    </Tag>
  );
}

/**
 * Section — Consistent vertical padding wrapper for page sections.
 *
 * Padding: 80px mobile → 100px tablet → 120px desktop
 */
interface SectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  as?: React.ElementType;
}

export function Section({
  children,
  id,
  className,
  as: Tag = "section",
}: SectionProps) {
  return (
    <Tag
      id={id}
      className={cn(
        "py-20 md:py-[100px] lg:py-[120px] scroll-mt-16 md:scroll-mt-20",
        className
      )}
    >
      {children}
    </Tag>
  );
}

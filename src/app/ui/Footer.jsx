import { Typography } from "@/app/ui/Typography";
import { cn } from "@/lib/utils";

export function Footer({
  brand,
  copyright,
  disclaimer,
  links = [],
  className,
}) {
  return (
    <footer
      className={cn(
        "w-full mt-xxl py-lg bg-surface-container border-t border-surface-variant",
        className
      )}
    >
      <div className="max-w-container-max mx-auto px-gutter flex flex-col items-center gap-md text-center">
        <Typography
          variant="headline-md"
          as="h2"
          color="on-surface"
          weight="semibold"
        >
          {brand}
        </Typography>

        <div className="flex flex-col gap-xs">
          <Typography
            variant="label-sm"
            color="on-surface-variant"
            className="leading-relaxed"
          >
            {copyright}
          </Typography>

          <Typography
            variant="label-sm"
            color="on-surface-variant"
            className="opacity-70 leading-relaxed"
          >
            {disclaimer}
          </Typography>
        </div>

        <nav
          className="flex flex-wrap justify-center gap-lg mt-md"
          aria-label="Footer Navigation"
        >
          {links.map((link) => (
            <a
              key={link.label}
              href={link.url}
              className="transition-colors hover:text-on-surface"
            >
              <Typography
                variant="label-sm"
                color="on-surface-variant"
              >
                {link.label}
              </Typography>
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
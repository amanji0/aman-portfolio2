import type { TechIconItem } from "@/data/portfolio";

interface TechIconProps {
  item: TechIconItem;
  size?: "sm" | "md";
  staggerIndex?: number;
}

export function TechIcon({ item, size = "md", staggerIndex }: TechIconProps) {
  const dim = size === "sm" ? 18 : 30;
  const cls = [
    "tech-icon",
    size === "sm" ? "tech-icon-sm" : "group",
    staggerIndex !== undefined ? "stagger-item" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={cls}
      tabIndex={0}
      role="img"
      aria-label={item.name}
      style={
        staggerIndex !== undefined
          ? ({ "--i": staggerIndex } as React.CSSProperties)
          : undefined
      }
    >
      <img
        src={`https://cdn.simpleicons.org/${item.slug}/${item.color}`}
        alt=""
        width={dim}
        height={dim}
        loading="lazy"
        className={item.darkInvert ? "invert-on-light" : undefined}
      />
      <span className="tech-tooltip" role="tooltip">
        {item.name}
      </span>
    </div>
  );
}

import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";
import type { Feature } from "@/lib/site";

export function FeatureCard({
  feature,
  detailed = false,
  className,
}: {
  feature: Feature;
  /** Show the longer `detail` copy (used on the What We Do page). */
  detailed?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group rounded-2xl border border-hairline bg-canvas p-6 transition duration-200 hover:-translate-y-0.5 hover:border-ink/15 hover:shadow-[0_14px_40px_-16px_rgba(55,66,76,0.22)]",
        className,
      )}
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-lime/15 text-ink ring-1 ring-inset ring-lime/30 transition-colors group-hover:bg-lime/25">
        <Icon name={feature.icon} className="h-5 w-5" />
      </div>
      <h3 className="mt-5 text-lg font-semibold tracking-tight text-ink">
        {feature.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {detailed && feature.detail ? feature.detail : feature.description}
      </p>
    </div>
  );
}

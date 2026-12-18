import type { ReactNode } from "react";
import { BlurFade } from "@/components/ui/blur-fade";

/**
 * Rounded dark gradient page banner used at the top of every inner page. It sits
 * behind the fixed black header, so the logo and navigation stay readable.
 */
export default function PageHeader({
  label,
  title,
  intro,
  children,
}: {
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="section-dark relative overflow-hidden rounded-b-[2rem] pb-14 pt-28 text-white md:rounded-b-[3rem] md:pb-20 md:pt-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_75%_at_85%_0%,rgba(195,188,187,0.16),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 size-72 rounded-full bg-[radial-gradient(circle,rgba(195,188,187,0.1),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-[1200px] px-5 md:px-8">
        <BlurFade>
          <p className="pill-metal">{label}</p>
        </BlurFade>
        <BlurFade delay={0.06} offset={8}>
          <h1 className="mt-5 max-w-[22ch] font-display text-[clamp(2.1rem,4.8vw,3.6rem)] font-bold leading-[1.05] tracking-[-0.025em] text-white">
            {title}
          </h1>
        </BlurFade>
        {intro && (
          <BlurFade delay={0.1} offset={8}>
            <div className="mt-5 max-w-2xl text-base leading-relaxed text-[#c3bcbb] md:text-lg">
              {intro}
            </div>
          </BlurFade>
        )}
        {children && (
          <BlurFade delay={0.14} offset={8}>
            <div className="mt-7">{children}</div>
          </BlurFade>
        )}
      </div>
    </section>
  );
}

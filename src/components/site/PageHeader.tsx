import type { ReactNode } from "react";

/**
 * Inner-page heading on paper: left-aligned expanded display title, one plain
 * intro line and a hairline base. No banner gradient, no pill, no glow.
 */
export default function PageHeader({
  title,
  intro,
  children,
}: {
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-[#c9cdd2] bg-[#f7f7f5] pb-10 pt-10 md:pb-14 md:pt-14">
      <div className="mx-auto max-w-[1200px] px-5 md:px-8">
        <h1 className="display max-w-[16ch] text-[clamp(2.4rem,5.6vw,4.2rem)] text-[#141414]">
          {title}
        </h1>
        {intro && (
          <p className="mt-5 max-w-[58ch] text-[18px] leading-relaxed text-[#55585c] md:text-[19px]">
            {intro}
          </p>
        )}
        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
}

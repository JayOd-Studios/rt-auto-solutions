import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { asset } from "@/lib/asset";
import { SITE } from "@/lib/site";

/**
 * Dark rounded call-to-action band used at the bottom of inner pages. The
 * transparent logo sits on the dark surface only (never on a light background).
 */
export default function CtaBand({
  title = "Tell us what is going on with your car.",
  body = "Share a few details and we will get back to you during shop hours with next steps. If it is urgent, call the shop and we will help right away.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="section-dark relative mx-3 my-6 overflow-hidden rounded-[2rem] text-white md:mx-6 md:my-8 md:rounded-[2.5rem]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_15%_20%,rgba(195,188,187,0.14),transparent_70%)]"
      />
      <div className="relative mx-auto max-w-[1200px] px-5 py-14 md:px-10 md:py-20">
        <div className="grid items-center gap-8 md:grid-cols-[auto_1fr] md:gap-12">
          <BlurFade inView className="hidden sm:block">
            <Image
              src={asset(SITE.logoTransparent)}
              alt=""
              width={1965}
              height={1569}
              className="logo-glow h-24 w-auto md:h-32"
            />
          </BlurFade>

          <div>
            <BlurFade inView>
              <p className="pill-metal">Ready when you are</p>
            </BlurFade>
            <BlurFade inView delay={0.06} offset={8}>
              <h2 className="mt-4 max-w-[20ch] font-display text-[clamp(1.8rem,3.6vw,2.8rem)] font-bold leading-[1.08] tracking-[-0.02em] text-white">
                {title}
              </h2>
            </BlurFade>
            <BlurFade inView delay={0.1} offset={8}>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#c3bcbb]">{body}</p>
            </BlurFade>
            <BlurFade inView delay={0.14} offset={8}>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link href="/quote" className="btn-metal">
                  Request a Quote
                  <span aria-hidden="true">→</span>
                </Link>
                <a href={SITE.phoneHref} className="btn-metal-ghost">
                  <Phone aria-hidden="true" className="size-4" />
                  {SITE.phoneDisplay}
                </a>
              </div>
            </BlurFade>
          </div>
        </div>
      </div>
    </section>
  );
}

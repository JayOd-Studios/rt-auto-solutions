import Image from "next/image";
import Link from "next/link";
import { Phone } from "lucide-react";
import { BlurFade } from "@/components/ui/blur-fade";
import { asset } from "@/lib/asset";
import { SITE } from "@/lib/site";

/**
 * Dark call-to-action band used at the bottom of inner pages. The transparent
 * logo sits on the dark surface only (it is never placed on a light background).
 */
export default function CtaBand({
  title = "Tell us what is going on with your car.",
  body = "Share a few details and we will get back to you during shop hours with next steps. If it is urgent, call the shop and we will help right away.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="border-t border-[#c3bcbb]/10 bg-[#060606] text-white">
      <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-20">
        <div className="grid items-center gap-8 md:grid-cols-[auto_1fr] md:gap-12">
          <BlurFade inView className="hidden sm:block">
            <Image
              src={asset(SITE.logoTransparent)}
              alt=""
              width={1965}
              height={1569}
              className="h-24 w-auto md:h-32"
            />
          </BlurFade>

          <div>
            <BlurFade inView>
              <p className="label-mono flex items-center gap-3 text-[#c3bcbb]">
                <span aria-hidden="true" className="inline-block h-px w-7 bg-[#c3bcbb]" />
                Ready when you are
              </p>
            </BlurFade>
            <BlurFade inView delay={0.06} offset={14}>
              <h2 className="mt-3 max-w-[20ch] font-display text-[clamp(1.8rem,3.6vw,2.8rem)] font-bold leading-[1.08] tracking-[-0.02em] text-white">
                {title}
              </h2>
            </BlurFade>
            <BlurFade inView delay={0.1} offset={12}>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#c3bcbb]">{body}</p>
            </BlurFade>
            <BlurFade inView delay={0.14} offset={12}>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/quote"
                  className="inline-flex h-12 min-h-12 items-center gap-2 border border-[#c3bcbb]/70 bg-black px-6 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#e8e8e8] transition-colors hover:bg-[#c3bcbb] hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c3bcbb]"
                >
                  Request a Quote
                  <span aria-hidden="true">→</span>
                </Link>
                <a
                  href={SITE.phoneHref}
                  className="inline-flex h-12 min-h-12 items-center gap-2.5 border border-[#c3bcbb]/35 bg-black px-6 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#c3bcbb] hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c3bcbb]"
                >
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

import { THEME, CTA_LABEL } from "../../lib/constants";
import { CartIcon } from "../ui/Icons";

const REASONS = [
  "সম্পূর্ন স্বাস্থ্যকর পরিবেশে তৈরি",
  "কোন প্রকার ক্ষতিকর ক্যামিক্যাল প্রিজারভেটিভ ব্যবহার হয় না।",
  "একদম টাটকা ও অরিজিনাল স্বাদ ঠিক রাখতে অর্ডার নেয়ার পর তৈরি করে পাঠানো হয়",
];

const IMG_SIZE = 380;

export default function WhyChooseUs() {
  return (
    <section className="px-4 py-12 md:px-8 md:py-16" style={{ backgroundColor: THEME.neutral }}>
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[1fr,minmax(340px,400px)] lg:gap-14 lg:items-center">
        <div>
          <h2
            className="font-heading text-xl font-bold md:text-2xl lg:text-3xl"
            style={{ color: THEME.primary }}
          >
            আমাদের কাছে থেকে কেন নিবেন?
          </h2>
          <ul className="mt-6 space-y-3.5">
            {REASONS.map((text, i) => (
              <li key={i} className="flex items-start gap-3">
                <span
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-white text-xs font-bold"
                  style={{ backgroundColor: THEME.primary }}
                  aria-hidden
                >
                  ✓
                </span>
                <span className="text-sm leading-relaxed md:text-base" style={{ color: THEME.dark }}>
                  {text}
                </span>
              </li>
            ))}
          </ul>
          <a
            href="#order"
            className="font-heading mt-8 inline-flex items-center gap-2.5 rounded-xl border-2 border-dashed px-7 py-4 text-base font-semibold transition-all hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ borderColor: THEME.primary, color: THEME.primary }}
          >
            <CartIcon style={{ color: THEME.primary }} className="h-5 w-5 shrink-0" />
            {CTA_LABEL}
          </a>
        </div>
        <div
          className="mx-auto w-full overflow-hidden rounded-2xl border-2 shadow-md"
          style={{
            borderColor: THEME.primary,
            backgroundColor: THEME.neutral,
            minWidth: IMG_SIZE,
            minHeight: IMG_SIZE,
            maxWidth: IMG_SIZE,
            maxHeight: IMG_SIZE,
          }}
        >
          <div
            className="flex h-full w-full flex-col items-center justify-center p-4 text-sm"
            style={{ color: THEME.dark }}
          >
            <span className="opacity-80">সন্দেশ ইমেজ</span>
            <span className="mt-1 text-xs opacity-60">{IMG_SIZE}×{IMG_SIZE}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

import { THEME, CTA_LABEL } from "../../lib/constants";
import { CartIcon } from "../ui/Icons";

const FEATURES = [
  "এক প্যাকেটে পাবেন পাঁচ রকমের, পাঁচ আইটেমের ভিন্ন ভিন্ন স্বাদের ছানার সন্দেশ।",
  "ঘাটি গরু দুধের ফুল ক্রীম ছানা দিয়ে তৈরি একবার খেলেই বুঝতে পারবেন ইনশাআল্লাহ",
  "বাহারী আইটেমের অথেনটিক এই সন্দেশ গুলো শুধু দেখতেই সুন্দর না,, খেতেও দারুণ টেস্টি।",
  "মুখে দিয়ে কামড় দিলেই বুঝবেন কতটা সফট।",
  "আমাদের নিজস্ব কারখানায় উৎপাদিত",
  "সরাসরি দেশী গরুর দুধ থেকে ছানা কেটে তৈরী হয়।",
  "আমরা কোন প্রকার গুড়ো দুধ ব্যবহার করি না।",
];

const IMG_SIZE = 380;

export default function ComboFeatures() {
  return (
    <section className="px-4 py-12 md:px-8 md:py-16" style={{ backgroundColor: THEME.white }}>
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-[1fr,minmax(340px,400px)] lg:gap-14 lg:items-center">
        <div>
          <p className="text-xs opacity-50" style={{ color: THEME.dark }}>
            Comments are closed.
          </p>
          <h2
            className="font-heading mt-1 text-xl font-bold md:text-2xl lg:text-3xl"
            style={{ color: THEME.primary }}
          >
            আমাদের কম্বো সন্দেশের বৈশিষ্ট্য
          </h2>
          <p
            className="mt-4 text-base leading-relaxed"
            style={{ color: THEME.dark }}
          >
            অনেকেই ছোটবেলা থেকেই সন্দেশ পছন্দ করেন কিন্তু খাঁটি স্বাদের দুধের সন্দেশ খুঁজে পেতে হিমশিম খান। আমাদের এই কম্বো সন্দেশ সেই চাহিদা পূরণ করবে।
          </p>
          <ul className="mt-6 space-y-3.5">
            {FEATURES.map((text, i) => (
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

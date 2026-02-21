import { THEME, CTA_LABEL } from "../../lib/constants";
import { CartIcon } from "../ui/Icons";

export default function Hero() {
  return (
    <section
      className="relative px-4 py-14 md:px-8 md:py-20 lg:py-24"
      style={{
        background: `linear-gradient(135deg, rgba(185, 28, 28, 0.06) 0%, ${THEME.neutral} 50%, ${THEME.white} 100%)`,
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:items-center md:gap-12 lg:gap-16">
        <div className="min-w-0 flex-1">
          <p
            className="font-heading text-xs font-semibold uppercase tracking-widest md:text-sm"
            style={{ color: THEME.primary, opacity: 0.9 }}
          >
            খাঁটি ছানার সন্দেশ
          </p>
          <h1
            className="font-heading mt-2 text-2xl font-bold leading-tight tracking-tight md:text-3xl lg:text-[2.35rem] lg:leading-tight"
            style={{ color: THEME.primary }}
          >
            দেশী গরুর দুধের খাঁটি ছানার কম্বো সন্দেশ।
          </h1>
          <p
            className="mt-6 max-w-xl text-base leading-relaxed text-stone-600 md:text-lg md:leading-7"
            style={{ color: THEME.dark }}
          >
            দেশী গরুর দুধের খাঁটি ছানা অত্যন্ত পুষ্টিকর ও স্বাস্থ্যকর। ভিটামিন, ক্যালসিয়াম, প্রোটিন, ল্যাকটোজ ও অন্যান্য উপকারী উপাদানে ভরপুর। ছানা খেলে শরীরের পুষ্টি, মস্তিষ্কের বিকাশ, হাড় ও দাঁতের স্বাস্থ্য ইত্যাদি নানা উপকার পাওয়া যায়। এটি প্রাকৃতিক ও উপকারী খাবার।
          </p>
          <a
            href="#order"
            className="font-heading mt-8 inline-flex items-center gap-2.5 rounded-xl px-7 py-4 text-base font-semibold text-white shadow-lg transition-all hover:opacity-95 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            style={{ backgroundColor: THEME.primary }}
          >
            <CartIcon className="h-5 w-5 shrink-0 text-white" />
            {CTA_LABEL}
          </a>
        </div>
        <div
          className="shrink-0 overflow-hidden rounded-2xl shadow-xl md:ml-auto"
          style={{
            backgroundColor: THEME.neutral,
            width: "min(100%, 420px)",
            aspectRatio: "1",
            boxShadow: "0 20px 25px -5px rgba(0,0,0,0.08), 0 8px 10px -6px rgba(0,0,0,0.05), 0 0 0 2px rgba(185,28,28,0.08)",
          }}
        >
          <div
            className="flex h-full w-full flex-col items-center justify-center p-6"
            style={{ color: THEME.dark }}
          >
            <span className="text-sm font-medium opacity-80">কম্বো সন্দেশ ইমেজ</span>
            <span className="mt-1.5 text-xs opacity-60">৪২০ × ৪২০</span>
          </div>
        </div>
      </div>
    </section>
  );
}

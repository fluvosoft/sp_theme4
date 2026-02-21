import { THEME } from "../../lib/constants";

const PLACEHOLDER_SIZE = 220;

export default function FiveItems() {
  return (
    <section className="px-4 py-12 md:px-8 md:py-16" style={{ backgroundColor: THEME.neutral }}>
      <div className="mx-auto max-w-6xl">
        <h2
          className="font-heading text-center text-xl font-bold md:text-2xl lg:text-3xl"
          style={{ color: THEME.primary }}
        >
          মজাদার এই ছানার কম্বো তে পাবেন পাঁচটি আইটেম
        </h2>
        <div className="mt-10 grid grid-cols-3 gap-4 md:gap-6 lg:gap-8">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="aspect-square overflow-hidden rounded-xl border-2 shadow-sm transition-shadow hover:shadow-md"
              style={{
                borderColor: THEME.primary,
                backgroundColor: THEME.white,
              }}
            >
              <div
                className="flex h-full w-full flex-col items-center justify-center p-2 text-sm"
                style={{ color: THEME.dark }}
              >
                <span className="opacity-80">সন্দেশ {i}</span>
                <span className="mt-1 text-xs opacity-60">{PLACEHOLDER_SIZE}×{PLACEHOLDER_SIZE}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

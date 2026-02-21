import { THEME } from "../../lib/constants";

export default function Footer() {
  return (
    <footer
      className="py-6 text-center text-sm md:py-8"
      style={{
        borderTop: `1px solid ${THEME.neutral}`,
        backgroundColor: THEME.white,
        color: THEME.dark,
      }}
    >
      <p className="font-body inline-flex items-center justify-center gap-1">
        Copyright © {new Date().getFullYear()} | Made by FluvoSoft
      </p>
    </footer>
  );
}

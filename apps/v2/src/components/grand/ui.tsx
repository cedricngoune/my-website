export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="sd-rise relative flex items-center gap-5 text-xs uppercase tracking-[0.14em]">
      <span aria-hidden="true" className="sd-rule h-px w-16 bg-ink" />
      {children}
    </p>
  );
}

export const splitTitle =
  "flex flex-col text-[clamp(44px,10.4vw,150px)] font-medium uppercase leading-[0.92] tracking-[-0.035em]";

export const container = "mx-auto w-full max-w-[1440px] px-6 md:px-12";

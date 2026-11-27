import Reveal from "@/components/Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  as?: "h1" | "h2";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "light",
  as = "h2",
}: SectionHeadingProps) {
  const Heading = as;
  const isCenter = align === "center";
  const isDark = tone === "dark";

  return (
    <Reveal className={isCenter ? "mx-auto text-center" : ""}>
      <div className={isCenter ? "mx-auto max-w-2xl" : "max-w-2xl"}>
        <p className={`eyebrow ${isDark ? "!text-cream/60" : ""}`}>{eyebrow}</p>
        <Heading
          className={`mt-4 text-4xl leading-[1.1] md:text-5xl ${
            isDark ? "text-cream" : "text-charcoal"
          }`}
        >
          {title}
        </Heading>
        {description ? (
          <p
            className={`mt-5 text-base leading-relaxed ${
              isDark ? "text-cream/70" : "text-muted"
            }`}
          >
            {description}
          </p>
        ) : null}
      </div>
    </Reveal>
  );
}
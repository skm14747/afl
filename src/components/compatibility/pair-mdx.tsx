import type { ComponentProps } from "react";

export const pairMdxComponents = {
  h2: (props: ComponentProps<"h2">) => (
    <h2
      className="text-xl font-medium mt-10 mb-4 first:mt-0"
      style={{ fontFamily: "var(--font-display)" }}
      {...props}
    />
  ),
  h3: (props: ComponentProps<"h3">) => (
    <h3
      className="text-lg font-medium mt-8 mb-3"
      style={{ fontFamily: "var(--font-display)" }}
      {...props}
    />
  ),
  p: (props: ComponentProps<"p">) => (
    <p
      className="text-[var(--color-muted-fg)] leading-[1.8] mb-4 text-[0.95rem]"
      {...props}
    />
  ),
  ul: (props: ComponentProps<"ul">) => (
    <ul
      className="list-disc pl-6 mb-4 space-y-1 text-[var(--color-muted-fg)] text-[0.95rem]"
      {...props}
    />
  ),
  ol: (props: ComponentProps<"ol">) => (
    <ol
      className="list-decimal pl-6 mb-4 space-y-1 text-[var(--color-muted-fg)] text-[0.95rem]"
      {...props}
    />
  ),
  li: (props: ComponentProps<"li">) => (
    <li className="leading-[1.7]" {...props} />
  ),
  strong: (props: ComponentProps<"strong">) => (
    <strong className="font-semibold text-[var(--color-fg)]" {...props} />
  ),
  a: (props: ComponentProps<"a">) => (
    <a
      className="text-[var(--cosmic-rose)] underline underline-offset-2 hover:text-[var(--crimson-love)] transition-colors"
      {...props}
    />
  ),
  blockquote: (props: ComponentProps<"blockquote">) => (
    <blockquote
      className="border-l-2 border-[var(--cosmic-rose)]/40 pl-4 italic text-[var(--color-muted-fg)] my-6"
      {...props}
    />
  ),
};

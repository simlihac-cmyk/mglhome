import type { MDXComponents } from "mdx/types";

export const mdxComponents: MDXComponents = {
  h2: (props) => <h2 className="subsection-title mt-10" {...props} />,
  h3: (props) => <h3 className="card-title mt-8" {...props} />,
  p: (props) => <p className="body-copy mt-4 text-[color:var(--color-body)]" {...props} />,
  ul: (props) => <ul className="body-copy mt-4 list-disc space-y-2.5 pl-5 text-[color:var(--color-body)]" {...props} />,
  ol: (props) => <ol className="body-copy mt-4 list-decimal space-y-2.5 pl-5 text-[color:var(--color-body)]" {...props} />,
  li: (props) => <li className="pl-1" {...props} />,
  strong: (props) => <strong className="font-semibold text-[var(--color-ink)]" {...props} />,
  a: (props) => (
    <a
      className="font-medium text-[var(--color-crimson)] underline decoration-[color:color-mix(in_srgb,var(--color-crimson)_35%,transparent)] underline-offset-4 transition-colors hover:text-[var(--color-charcoal)]"
      {...props}
    />
  ),
  blockquote: (props) => (
    <blockquote
      className="mt-6 border-l-2 border-[color:color-mix(in_srgb,var(--color-crimson)_30%,white)] pl-4 italic text-[color:var(--color-body)]"
      {...props}
    />
  ),
  hr: (props) => <hr className="my-10 border-[color:var(--color-border)]" {...props} />,
};

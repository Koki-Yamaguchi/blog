import type { MDXComponents } from "mdx/types";

const components: MDXComponents = {
  // example override:
  // h2: (props) => <h2 className="mt-8 scroll-m-20 text-3xl" {...props} />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}

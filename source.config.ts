import { remarkMdxMermaid } from "fumadocs-core/mdx-plugins";
import { defineConfig, defineDocs } from "fumadocs-mdx/config";
import lastModified from "fumadocs-mdx/plugins/last-modified";
import { stat } from "node:fs/promises";

export const docs = defineDocs({
  dir: "content/docs",
});

export default defineConfig({
  plugins: [
    lastModified({
      // content isn't committed to git yet, so use filesystem mtime
      versionControl: async (filePath) => (await stat(filePath)).mtime,
    }),
  ],
  mdxOptions: {
    remarkPlugins: [remarkMdxMermaid],
    rehypeCodeOptions: {
      // Dual Shiki themes; fumadocs keeps `defaultColor: false` so tokens
      // emit --shiki-light/--shiki-dark vars and follow the site theme.
      themes: {
        light: "github-light",
        dark: "github-dark-default",
      },
      // Opt-in inline code highlighting: `code{:lang}`. Plain inline code
      // and blocks without a language (defaultLanguage: plaintext) are
      // untouched and render cleanly.
      inline: "tailing-curly-colon",
    },
  },
});

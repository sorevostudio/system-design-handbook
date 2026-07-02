import { readFile } from "node:fs/promises";
import { source } from "@/lib/source";
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  PageLastUpdate,
} from "fumadocs-ui/layouts/docs/page";
import { notFound } from "next/navigation";
import { getMDXComponents } from "@/components/mdx";
import type { Metadata } from "next";
import { createRelativeLink } from "fumadocs-ui/mdx";
import { LessonProgress } from "@/components/lesson-progress";
import { ScrollProgress } from "@/components/scroll-progress";

function isLesson(slugs: string[]) {
  return slugs.length === 2;
}

async function readingTimeMinutes(absolutePath: string) {
  try {
    const raw = await readFile(absolutePath, "utf8");
    const prose = raw
      .replace(/```[\s\S]*?```/g, "")
      .replace(/^---[\s\S]*?---/, "");
    const words = prose.split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 200));
  } catch {
    return null;
  }
}

export default async function Page(props: PageProps<"/docs/[[...slug]]">) {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  const MDX = page.data.body;
  const minutes = page.absolutePath
    ? await readingTimeMinutes(page.absolutePath)
    : null;
  const totalLessons = source
    .getPages()
    .filter((p) => isLesson(p.slugs)).length;

  return (
    <DocsPage toc={page.data.toc} full={page.data.full}>
      <ScrollProgress />
      <DocsTitle>{page.data.title}</DocsTitle>
      <DocsDescription>{page.data.description}</DocsDescription>
      {minutes !== null && (
        <p className="-mt-4 mb-2 text-sm text-fd-muted-foreground">
          {minutes} min read
        </p>
      )}
      <DocsBody>
        <MDX
          components={getMDXComponents({
            a: createRelativeLink(source, page),
          })}
        />
      </DocsBody>
      {isLesson(page.slugs) && (
        <LessonProgress slug={page.url} totalLessons={totalLessons} />
      )}
      {page.data.lastModified && (
        <PageLastUpdate date={new Date(page.data.lastModified)} />
      )}
    </DocsPage>
  );
}

export async function generateStaticParams() {
  return source.generateParams();
}

export async function generateMetadata(
  props: PageProps<"/docs/[[...slug]]">,
): Promise<Metadata> {
  const params = await props.params;
  const page = source.getPage(params.slug);
  if (!page) notFound();

  return {
    title: page.data.title,
    description: page.data.description,
  };
}

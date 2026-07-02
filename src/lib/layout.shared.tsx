import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import { LogoMark } from "@/components/logo";

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <>
          <LogoMark className="size-6" />
          <span className="font-semibold">System Design Course</span>
        </>
      ),
    },
    links: [
      {
        text: "Roadmap",
        url: "/docs",
        active: "url",
      },
      {
        text: "Case Studies",
        url: "/docs/module-14",
        active: "nested-url",
      },
      {
        text: "Interview Framework",
        url: "/docs/module-15",
        active: "nested-url",
      },
    ],
  };
}

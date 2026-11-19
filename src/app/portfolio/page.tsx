import type { Metadata } from "next";
import Link from "next/link";
import { projects } from "@/data/projects";

export const metadata: Metadata = {
  title: "Portfolio",
};

export default function PortfolioPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-24">
      <h1 className="text-4xl font-semibold">Portfolio</h1>
      <ul className="mt-8 space-y-2">
        {projects.map((project) => (
          <li key={project.slug}>
            <Link href={`/portfolio/${project.slug}`} className="underline">
              {project.title}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}

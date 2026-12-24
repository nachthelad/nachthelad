import { Header } from "@/components/header";
import { getProjects } from "@/lib/notion";
import { Contact } from "@/components/contact";
import { EntryAvatar } from "@/components/entry-avatar";
import { PortfolioDirectory, PortfolioDirectoryFallback } from "@/components/portfolio-directory";
import { Suspense } from "react";
import { ExternalLink } from "lucide-react";
import Link from "next/link";

// Revalidate every 10 minutes — Notion changes appear within 10 minutes, no deploy needed
export const revalidate = 600;

export default async function HomePage() {
  let entries: Awaited<ReturnType<typeof getProjects>> = [];
  let notionError = false;
  try {
    entries = await getProjects();
  } catch (err) {
    console.error("[Notion] Error fetching projects:", err);
    notionError = true;
  }

  const projects = entries.filter((entry) => entry.type === "Project");
  const bots = entries.filter((entry) => entry.type === "Bot");
  const featuredProject = projects[0];
  const listedProjects = featuredProject ? projects.slice(1) : projects;
  const featuredHasIcon = Boolean(featuredProject?.avatar || featuredProject?.projectLogo);

  return (
    <main id="main-content" className="motion-safe:animate-in motion-safe:fade-in motion-safe:duration-700">

      {/* ── Sección 1: Hero ── */}
      <section className="px-4 pt-12 pb-2 text-center sm:px-6 sm:pt-16">
        <Header />

        {featuredProject && (
          <div className="mx-auto mt-8 w-full max-w-2xl">
            <Link
              href={featuredProject.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Ver proyecto destacado: ${featuredProject.name}`}
              className="group block rounded-2xl border border-border bg-card p-1.5 text-left transition-colors hover:border-primary/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              <div className="rounded-[0.625rem] px-4 py-4 sm:px-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-primary">
                  Proyecto destacado
                </p>
                <div className="flex items-start gap-3 sm:items-center sm:gap-4">
                  {featuredHasIcon && <EntryAvatar entry={featuredProject} />}
                  <div className="min-w-0 flex-1">
                    <p className="text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
                      {featuredProject.name}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {featuredProject.description}
                    </p>
                  </div>
                  <ExternalLink className="mt-1 h-5 w-5 shrink-0 text-primary opacity-50 transition-opacity group-hover:opacity-100 sm:mt-0" />
                </div>
              </div>
            </Link>
          </div>
        )}
      </section>

      {/* ── Sección 2: Proyectos ── */}
      <section className="pt-6 pb-4 px-4 sm:px-6">
        <div id="portfolio" className="w-full max-w-2xl mx-auto scroll-mt-8">
          <Suspense fallback={<PortfolioDirectoryFallback projects={listedProjects} error={notionError} />}>
            <PortfolioDirectory projects={listedProjects} bots={bots} error={notionError} />
          </Suspense>
        </div>
      </section>

      {/* ── Sección 3: Contacto ── */}
      <footer className="pt-12 pb-12 px-4 sm:px-6 text-center">
        <div className="w-full max-w-2xl mx-auto">
          <Contact />
        </div>
      </footer>

    </main>
  );
}

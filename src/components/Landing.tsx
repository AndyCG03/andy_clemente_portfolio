import { profile } from "@/content/profile";
import { education } from "@/content/experience";
import { catalog, publicRepos } from "@/lib/github";
import { personJsonLd, projectsJsonLd } from "@/lib/seo";
import { I18nProvider } from "@/i18n/I18nProvider";
import type { Locale } from "@/i18n/types";
import { AssistantWidget } from "./assistant/AssistantWidget";
import { MotionProvider } from "./effects/MotionProvider";
import { ScrollProgress } from "./effects/ScrollProgress";
import { BootScreen } from "./effects/BootScreen";
import { ScrollReveal } from "./effects/ScrollReveal";
import { Footer } from "./layout/Footer";
import { Navbar } from "./layout/Navbar";
import { Hero } from "./sections/Hero";
import { Projects } from "./sections/Projects";
import { Profile } from "./sections/Profile";
import { Stats } from "./sections/Stats";

export async function Landing({
  locale,
  archive = false,
}: {
  locale: Locale;
  archive?: boolean;
}) {
  const repos = await publicRepos();
  const now = new Date();
  const years = Math.floor(
    (now.getTime() - Date.parse(profile.careerStart)) / 31557600000,
  );
  const items = catalog(repos);
  return (
    <I18nProvider locale={locale}>
      <MotionProvider>
        {!archive && <BootScreen />}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(archive ? projectsJsonLd(locale, items) : personJsonLd(locale)).replace(/</g, "\\u003c"),
          }}
        />
        <ScrollProgress />
        <Navbar archive={archive} />
        <main id="top">
          {!archive && <Hero />}
          <div className="inverse">
            <Projects
              items={archive ? items : items.slice(0, 8)}
              archive={archive}
              total={items.length}
            />
          </div>
          {!archive && (
            <>
              <Stats years={years} projects={items.length} gpa={education.gpa} />
              <Profile />
            </>
          )}
        </main>
        <Footer year={now.getFullYear()} />
        <AssistantWidget />
        <ScrollReveal />
      </MotionProvider>
    </I18nProvider>
  );
}

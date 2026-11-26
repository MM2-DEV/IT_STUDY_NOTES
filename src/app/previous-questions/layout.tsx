import {
  DesktopQuestionsSidebar,
  MobileQuestionsNav,
} from "@/components/previous-questions/questions-sidebar";
import { getQuestionGroups, toNavQuestionGroups } from "@/lib/previous-questions";
import { SiteFooter } from "@/components/site-footer";

export default async function PreviousQuestionsLayout({
  children,
}: LayoutProps<"/previous-questions">) {
  const groups = toNavQuestionGroups(await getQuestionGroups());

  return (
    <div className="flex w-full flex-1">
      <DesktopQuestionsSidebar groups={groups} />

      {/* The footer sits in the content column only, so the sidebar runs the full page height. */}
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="sticky top-(--header-height) z-30 border-b border-border/70 bg-background/90 px-4 py-2 backdrop-blur-md sm:px-6 lg:hidden">
          <MobileQuestionsNav groups={groups} />
        </div>
        <div className="flex-1">{children}</div>
        <SiteFooter />
      </div>
    </div>
  );
}

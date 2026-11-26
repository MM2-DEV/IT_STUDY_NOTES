"use client";

import { useState } from "react";
import { PanelLeft } from "lucide-react";

import { TopicsSidebar } from "@/components/topics/topics-sidebar";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { NavCategory, SidebarSection } from "@/lib/topics";

/** Sidebar in a slide-out panel for screens narrower than the desktop layout. */
export function MobileTopicsNav({
  categories,
  section,
}: {
  categories: NavCategory[];
  section: SidebarSection;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger render={<Button variant="outline" size="sm" />}>
        <PanelLeft data-icon="inline-start" aria-hidden="true" />
        {section.examFilter ? "Browse topics" : `Browse ${section.title}`}
      </SheetTrigger>
      <SheetContent side="left" className="w-80 gap-0 p-0">
        <SheetHeader className="border-b">
          <SheetTitle>{section.title}</SheetTitle>
          <SheetDescription>Categories, topics and subtopics</SheetDescription>
        </SheetHeader>
        <div className="flex min-h-0 flex-1 flex-col px-3 pt-3">
          <TopicsSidebar categories={categories} section={section} onNavigate={() => setOpen(false)} />
        </div>
      </SheetContent>
    </Sheet>
  );
}

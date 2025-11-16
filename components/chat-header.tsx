"use client";

import { memo } from "react";
import { useSidebar } from "@/components/ui/sidebar";
import { BurgerToggle } from "./sidebar-mobile-toggle";

function PureChatHeader() {
  const { isMobile } = useSidebar();

  return (
    <header
      className="sticky top-0 z-20 flex items-center gap-2 bg-background px-2 py-6 md:px-3 border-b"
      role="banner"
    >
      {isMobile && <BurgerToggle />}
    </header>
  );
}

export const ChatHeader = memo(PureChatHeader);

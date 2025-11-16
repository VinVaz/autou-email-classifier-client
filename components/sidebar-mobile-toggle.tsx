"use client";

import { useSidebar } from "@/components/ui/sidebar";
import { BurgerIcon } from "./icons";
import { Button } from "./ui/button";

export function BurgerToggle() {
  const { toggleSidebar } = useSidebar();

  return (
    <Button
      className="h-8 px-2 md:h-fit md:px-2"
      onClick={toggleSidebar}
      variant="ghost"
      aria-label="Abrir menu lateral"
    >
      <BurgerIcon className="size-6" />
    </Button>
  );
}

"use client";

import Link from "next/link";
import Image from "next/image";
import { SidebarMenu, useSidebar } from "@/components/ui/sidebar";
import { SidebarToggle } from "./sidebar-toggle";
import { X } from "lucide-react";
import { Button } from "./ui/button";

export function AppSidebarMenu() {
  const { state, setOpenMobile, isMobile } = useSidebar();

  const isCollapsed = state === "collapsed";

  return (
    <SidebarMenu>
      {isCollapsed ? (
        <div className="flex flex-row items-center justify-between py-2">
          <SidebarToggle />
        </div>
      ) : (
        <div className="flex flex-row items-center justify-between py-2">
          <Link
            className="flex flex-row items-center px-2 py-1 cursor-pointer"
            aria-label="Ir para a página inicial"
            href="/"
            onClick={() => {
              setOpenMobile(false);
            }}
          >
            <Image
              src="/assets/icons/logo.svg"
              alt="SDR Chat logo"
              width={90}
              height={90}
            />
            <span className="font-semibold text-xl ">AutoMail</span>
          </Link>
          {isMobile ? (
            <Button
              onClick={() => setOpenMobile(false)}
              aria-label="Fechar menu lateral"
              variant={"ghost"}
            >
              <X className="size-6" />
            </Button>
          ) : (
            <SidebarToggle />
          )}
        </div>
      )}
    </SidebarMenu>
  );
}

"use client";

import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from "@/components/ui/sidebar";
import { AppSidebarMenu } from "@/components/app-sidebar-menu";

export function AppSidebar() {
  return (
    <>
      <Sidebar className="group-data-[side=left]:border-r-0">
        <SidebarHeader>
          <AppSidebarMenu />
        </SidebarHeader>
        <SidebarContent>History</SidebarContent>
        <SidebarFooter>Footer</SidebarFooter>
      </Sidebar>
    </>
  );
}

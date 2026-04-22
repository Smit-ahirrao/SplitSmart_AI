"use client";

import { BottomNav } from "@/components/BottomNav";
import { Header } from "@/components/Header";
import { Sidebar } from "@/components/Sidebar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <Sidebar />
      <main className="min-h-screen px-4 pb-28 pt-24 md:ml-[16rem] md:px-8 md:pb-12 lg:px-12">
        <div className="mx-auto max-w-screen-2xl">
          {children}
        </div>
      </main>
      <BottomNav />
    </>
  );
}

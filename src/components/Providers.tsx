"use client";

import { SessionProvider } from "next-auth/react";
import { Toaster } from "sonner";
import { LanguageProvider } from "@/i18n/LanguageContext";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <LanguageProvider>
        <Toaster position="top-right" theme="dark" richColors />
        {children}
      </LanguageProvider>
    </SessionProvider>
  );
}

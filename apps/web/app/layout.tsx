import localFont from "next/font/local";

import { StoreProvider } from "@pegasus/data-access/provider";

import { Providers } from "../providers/Providers";

import type { Metadata } from "next";
import { AppLayout } from "../components/layout/AppLayout";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: "Pegasus Airlines",
  description: "Ucuz uçuş fırsatları ve rezervasyon",
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="tr">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <StoreProvider>
          <Providers>
            <AppLayout>{children}</AppLayout>
          </Providers>
        </StoreProvider>
      </body>
    </html>
  );
};

export default RootLayout;

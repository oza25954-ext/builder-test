import localFont from "next/font/local";

import { StoreProvider } from "@pegasus/data-access/provider";
import { AppLayout, PegasusThemeProvider } from "@pegasus/design-system";

import type { Metadata } from "next";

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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <StoreProvider>
          <PegasusThemeProvider>
            <AppLayout
              headerProps={{
                logoUrl: "/",
              }}
            >
              {children}
            </AppLayout>
          </PegasusThemeProvider>
        </StoreProvider>
      </body>
    </html>
  );
}

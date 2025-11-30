import { PegasusThemeProvider, AppLayout } from "@pegasus/design-system";
import type { Metadata } from "next";
import localFont from "next/font/local";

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
        <PegasusThemeProvider>
          <AppLayout
            headerProps={{
              logoUrl: "/",
            }}
          >
            {children}
          </AppLayout>
        </PegasusThemeProvider>
      </body>
    </html>
  );
}

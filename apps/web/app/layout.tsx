import type { Metadata } from "next";

import { AppLayout } from "@/components/layout/AppLayout";
import { Providers } from "@/providers/Providers";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";

import { openSans } from "./fonts";

export const metadata: Metadata = {
  description: "Pegasus Airlines Digital Transformation",
  title: "Pegasus Airlines (NEXT)",
};

const RootLayout = async ({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) => {
  const { locale } = await params;

  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body className={openSans.variable}>
        <NextIntlClientProvider messages={messages}>
          <Providers>
            <AppLayout>{children}</AppLayout>
          </Providers>
        </NextIntlClientProvider>
      </body>
    </html>
  );
};

export default RootLayout;

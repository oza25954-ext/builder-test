import type { NextRequest } from "next/server";

import createMiddleware from "next-intl/middleware";
import { NextResponse } from "next/server";

import type { Locale } from "@pegasus/i18n";

import { routing } from "./i18n/routing";

const intlMiddleware = createMiddleware(routing);

export const proxy = (request: NextRequest) => {
  const lang = request.nextUrl.searchParams.get("language");

  if (lang && routing.locales.includes(lang as Locale)) {
    const url = request.nextUrl.clone();
    url.searchParams.delete("language");

    const response = NextResponse.redirect(url);
    response.cookies.set("NEXT_LOCALE", lang, {
      path: "/",
      maxAge: 31536000,
      sameSite: "lax",
    });
    return response;
  }

  return intlMiddleware(request);
};

export const config = {
  // Match all pathnames except for
  // - /api (API routes)
  // - /_next (Next.js internals)
  // - /_static (inside /public)
  // - all root files inside /public (e.g. favicon.ico)
  matcher: ["/", "/((?!api|_next|_static|_vercel|.*\\..*).*)"],
};

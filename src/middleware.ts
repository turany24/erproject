import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

const publicPaths = ["/auth/sign-in", "/auth/sign-up"];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/login") {
    return NextResponse.redirect(new URL("/auth/sign-in", request.url));
  }
  if (pathname === "/register") {
    return NextResponse.redirect(new URL("/auth/sign-up", request.url));
  }

  // Ana sayfa: giriş yoksa sign-in'e, varsa dashboard'a yönlendir (404 önlenir)
  if (pathname === "/") {
    const token = await getToken({
      req: request,
      secret: process.env.NEXTAUTH_SECRET,
    });
    const destination = token ? "/dashboard" : "/auth/sign-in";
    const url = new URL(destination, request.url);
    if (!token) url.searchParams.set("callbackUrl", "/dashboard");
    return NextResponse.redirect(url);
  }

  const isPublic = publicPaths.some((p) => pathname.startsWith(p));
  if (isPublic) {
    return NextResponse.next();
  }

  const token = await getToken({
    req: request,
    secret: process.env.NEXTAUTH_SECRET,
  });

  if (!token) {
    const signInUrl = new URL("/auth/sign-in", request.url);
    signInUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(signInUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};

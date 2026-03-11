import { auth } from "@/auth";
import { NextResponse } from "next/server";

export default auth((req) => {
  const { nextUrl } = req;
  const isLoggedIn = !!req.auth;
  const role = req.auth?.user?.role;

  const isAdminPath = nextUrl.pathname.startsWith("/admin");
  const isAuthPath =
    nextUrl.pathname === "/login" || nextUrl.pathname === "/register";

  // Protect admin routes — must be logged in AND be ADMIN
  if (isAdminPath) {
    if (!isLoggedIn) {
      return NextResponse.redirect(new URL("/login?callbackUrl=/admin", nextUrl));
    }
    if (role !== "ADMIN") {
      return NextResponse.redirect(new URL("/?error=unauthorized", nextUrl));
    }
  }

  // Redirect already-logged-in users away from auth pages
  if (isAuthPath && isLoggedIn) {
    return NextResponse.redirect(new URL("/", nextUrl));
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)"],
};

import { NextRequest, NextResponse } from "next/server"

export function middleware(req: NextRequest) {
	const token = req.cookies.get("kuvica_token")?.value
	const { pathname } = req.nextUrl

	if (!token && pathname.startsWith("/dashboard")) {
		return NextResponse.redirect(new URL("/login", req.url))
	}

	if (
		token &&
		(pathname.startsWith("/login") || pathname.startsWith("/register"))
	) {
		return NextResponse.redirect(new URL("/dashboard", req.url))
	}

	if (token && pathname === "/") {
		return NextResponse.redirect(new URL("/dashboard", req.url))
	}

	return NextResponse.next()
}

export const config = {
	matcher: ["/login/:path*", "/register/:path*", "/dashboard/:path*", "/"],
}

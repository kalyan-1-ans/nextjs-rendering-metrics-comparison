import { NextResponse, type NextRequest } from 'next/server'
import { z } from 'zod'
import { guestCookieName } from '@/lib/guest'

export function proxy(request: NextRequest) {
  if (z.uuid().safeParse(request.cookies.get(guestCookieName)?.value).success) {
    return NextResponse.next()
  }

  const guestId = crypto.randomUUID()
  request.cookies.set(guestCookieName, guestId)
  const response = NextResponse.next({ request: { headers: request.headers } })
  response.cookies.set(guestCookieName, guestId, {
    httpOnly: true,
    sameSite: 'lax',
    secure: request.nextUrl.protocol === 'https:',
    path: '/',
    maxAge: 60 * 60 * 24 * 365,
  })
  return response
}

export const config = {
  matcher: ['/', '/about', '/contact/:path*', '/recipes/:path*', '/login', '/signup'],
}

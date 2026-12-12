import { NextResponse, type NextRequest } from 'next/server'
import { SESSION_COOKIE, TENANT_COOKIE } from '@/lib/admin-session'
import { evaluateHostSeoDecision } from '@/lib/seo-host-guard'
import { isServiceGuardExcludedPath, isWebsiteServiceAvailable } from '@/lib/service-status'
import { PREVIEW_COOKIE, protectPreviewResponse } from '@/lib/site-content/preview-protection'

export async function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl
  const hasPreviewCookie = Boolean(request.cookies.get(PREVIEW_COOKIE)?.value)

  const isPublicAdmin =
    pathname === '/admin/login'
    || pathname.startsWith('/admin/login/')
    || pathname === '/admin/logout'
    || pathname.startsWith('/admin/logout/')

  if (!isPublicAdmin && (pathname === '/admin' || pathname.startsWith('/admin/'))) {
    const hasSession = Boolean(request.cookies.get(SESSION_COOKIE)?.value)
    const hasTenant = Boolean(request.cookies.get(TENANT_COOKIE)?.value)
    if (!hasSession || !hasTenant) {
      const loginUrl = request.nextUrl.clone()
      loginUrl.pathname = '/admin/login'
      loginUrl.searchParams.set('reason', 'unauthorized')
      return NextResponse.redirect(loginUrl)
    }
  }

  const requestHost = request.headers.get('x-forwarded-host')?.split(',')[0]?.trim() || request.headers.get('host')?.trim() || ''
  const decision = evaluateHostSeoDecision({
    requestHost,
    canonicalHost: process.env.SITE_CONTENT_DOMAIN?.trim() || null,
    pathname,
    method: request.method,
  })

  if (decision.action === 'redirect_permanent' && decision.targetHost) {
    const target = new URL(`${pathname}${search}`, `https://${decision.targetHost}`)
    const redirectRes = NextResponse.redirect(target, decision.statusCode ?? 308)
    Object.entries(decision.headers).forEach(([k, v]) => redirectRes.headers.set(k, v))
    return redirectRes
  }

  if (!isServiceGuardExcludedPath(pathname)) {
    const available = await isWebsiteServiceAvailable(request)
    if (!available) {
      const rewrite = NextResponse.rewrite(new URL('/service-expired', request.url))
      protectPreviewResponse(rewrite.headers, hasPreviewCookie)
      Object.entries(decision.headers).forEach(([k, v]) => rewrite.headers.set(k, v))
      return rewrite
    }
  }

  const response = NextResponse.next()
  protectPreviewResponse(response.headers, hasPreviewCookie)
  Object.entries(decision.headers).forEach(([k, v]) => response.headers.set(k, v))
  return response
}

export const config = {
  matcher: ['/((?!_next/static|_next/image).*)'],
}

const base = import.meta.env.BASE_URL.replace(/\/$/, "")

export function withBase(path: string) {
  return path.startsWith("/") ? `${base}${path}` : path
}

export function isAppPathname(pathname: string) {
  return !base || pathname === base || pathname.startsWith(`${base}/`)
}

export function appPath(pathname = window.location.pathname) {
  const local =
    base && isAppPathname(pathname) ? pathname.slice(base.length) : pathname
  return local.replace(/\/$/, "") || "/"
}

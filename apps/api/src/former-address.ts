// Paths that servers call without a browser. They answer on every address.
const machine = /^\/(\.well-known\/|health$|api\/auth\/(jwks|oauth2\/(token|userinfo))$)/

/**
 * The sign-in hub moved from a workers.dev address to its own domain. People who arrive at the old address go to the
 * same page on the new one, so the sign-in cookies are set where Google sends them back to.
 */
export function hubMovedTo(method: string, url: URL, home: string) {
  const to = new URL(home)
  if (!url.hostname.endsWith('.workers.dev') || to.hostname === url.hostname) return null
  if (!['GET', 'HEAD'].includes(method) || machine.test(url.pathname)) return null
  return new URL(url.pathname + url.search, to).href
}

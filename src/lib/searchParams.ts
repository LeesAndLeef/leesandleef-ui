export function withoutParam(params: URLSearchParams, name: string) {
  const next = new URLSearchParams(params)
  next.delete(name)
  return next
}

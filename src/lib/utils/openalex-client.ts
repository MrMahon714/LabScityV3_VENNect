const OPENALEX_MAILTO = "noreply@mail.labscity.org";

export function buildOpenAlexUrl(
  path: string,
  params: Record<string, string | number>,
): string {
  const url = new URL(`https://api.openalex.org${path}`);
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, String(value));
  }
  url.searchParams.set("mailto", OPENALEX_MAILTO);
  if (process.env.OPENALEX_API_KEY) {
    url.searchParams.set("api_key", process.env.OPENALEX_API_KEY);
  }
  return url.toString();
}

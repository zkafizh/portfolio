import { getGitHubDataset } from "@/lib/github/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Public, normalized GitHub dataset for `zkafizh` only.
 *
 * Returns explicitly public fields (profile, normalized repositories,
 * statistics, freshness status). Never returns raw GitHub payloads,
 * headers, tokens, or internal errors. No query parameters are accepted,
 * so this cannot be used as a general GitHub proxy.
 */
export async function GET() {
  const dataset = await getGitHubDataset();
  return Response.json(
    {
      profile: dataset.profile,
      repositories: dataset.repositories,
      statistics: dataset.statistics,
      status: dataset.status,
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
      },
    },
  );
}

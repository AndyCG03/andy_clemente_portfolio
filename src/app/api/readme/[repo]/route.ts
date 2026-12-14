import { GITHUB_USER } from "@/content/profile";
import {publicRepos} from "@/lib/github";
export async function GET(_req: Request, ctx: RouteContext<"/api/readme/[repo]">) {
  const { repo } = await ctx.params;
  if (!(await publicRepos()).some(r=>r.name===repo)) return Response.json({ error: "not_found" }, { status: 404 });

  const headers: HeadersInit = { Accept: "application/vnd.github+json" };

  try {
    const res = await fetch(`https://api.github.com/repos/${GITHUB_USER}/${repo}/readme`, {
      headers,
      next: { revalidate: 60 * 60 * 6 },
    });
    if (!res.ok) return Response.json({ error: "not_found" }, { status: 404 });
    const data = (await res.json()) as { content: string; download_url: string; html_url: string };

    const markdown = Buffer.from(data.content, "base64").toString("utf8");
    // Relative paths in the README resolve against these:
    const rawBase = data.download_url.slice(0, data.download_url.lastIndexOf("/") + 1); // images
    const htmlBase = data.html_url.slice(0, data.html_url.lastIndexOf("/") + 1); // links

    return Response.json(
      { markdown, rawBase, htmlBase },
      { headers: { "Cache-Control": "public, s-maxage=21600, stale-while-revalidate=86400" } },
    );
  } catch {
    return Response.json({ error: "upstream_error" }, { status: 502 });
  }
}

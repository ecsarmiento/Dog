export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Content-Type": "application/json"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: cors });
    }

    const KEY = "top_scores";

    if (request.method === "GET") {
      const data = (await env.DOG_SCORES.get(KEY, "json")) || [];
      return new Response(JSON.stringify(data), { headers: cors });
    }

    if (request.method === "POST") {
      try {
        const body = await request.json();
        const entry = {
          name: String(body.name || "Player").slice(0, 18),
          country: String(body.country || "GL").slice(0, 2).toUpperCase(),
          score: Math.max(0, Math.min(99999, Number(body.score) || 0)),
          date: new Date().toISOString()
        };

        const scores = (await env.DOG_SCORES.get(KEY, "json")) || [];
        scores.push(entry);
        scores.sort((a, b) => b.score - a.score);
        const top50 = scores.slice(0, 50);

        await env.DOG_SCORES.put(KEY, JSON.stringify(top50));
        return new Response(JSON.stringify(top50), { headers: cors });
      } catch {
        return new Response(JSON.stringify({ error: "Invalid payload" }), { status: 400, headers: cors });
      }
    }

    return new Response("Not found", { status: 404, headers: cors });
  }
};

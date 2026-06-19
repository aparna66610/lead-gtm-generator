const CORS_HEADERS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "GET,POST,DELETE,OPTIONS",
  "access-control-allow-headers": "content-type,x-find-rats-owner",
  "access-control-max-age": "86400",
};

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    try {
      return await routeRequest(request, env);
    } catch (error) {
      return json({ error: error.message || "Unexpected error" }, 500);
    }
  },
};

async function routeRequest(request, env) {
  if (!env.DB) {
    return json({ error: "D1 binding DB is missing" }, 500);
  }

  const url = new URL(request.url);
  const ownerId = ownerFromRequest(request, url);

  if (url.pathname === "/api/health" && request.method === "GET") {
    return json({ ok: true, service: "find-rats-backend" });
  }

  if (url.pathname === "/api/workbooks" && request.method === "GET") {
    requireOwner(ownerId);
    const { results } = await env.DB.prepare(
      "SELECT id, name, payload, created_at, updated_at FROM workbooks WHERE owner_id = ? ORDER BY updated_at DESC LIMIT 50"
    )
      .bind(ownerId)
      .all();
    return json({
      workbooks: results.map((row) => safePayload(row)),
    });
  }

  if (url.pathname === "/api/workbooks" && request.method === "POST") {
    requireOwner(ownerId);
    const body = await request.json();
    const id = cleanId(body.id);
    const name = cleanName(body.name);
    const payload = body.payload && typeof body.payload === "object" ? body.payload : null;
    if (!id || !payload) {
      return json({ error: "Workbook id and payload are required" }, 400);
    }

    const now = new Date().toISOString();
    const payloadText = JSON.stringify({ ...payload, id, name, updatedAt: now });
    await env.DB.prepare(
      `INSERT INTO workbooks (id, owner_id, name, payload, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT(owner_id, id) DO UPDATE SET
         name = excluded.name,
         payload = excluded.payload,
         updated_at = excluded.updated_at`
    )
      .bind(id, ownerId, name, payloadText, now, now)
      .run();

    return json({ ok: true, workbook: JSON.parse(payloadText) });
  }

  const match = url.pathname.match(/^\/api\/workbooks\/([^/]+)$/);
  if (match && request.method === "GET") {
    requireOwner(ownerId);
    const id = cleanId(match[1]);
    const row = await env.DB.prepare("SELECT payload FROM workbooks WHERE owner_id = ? AND id = ?")
      .bind(ownerId, id)
      .first();
    if (!row) return json({ error: "Workbook not found" }, 404);
    return json({ workbook: safeJson(row.payload) });
  }

  if (match && request.method === "DELETE") {
    requireOwner(ownerId);
    const id = cleanId(match[1]);
    await env.DB.prepare("DELETE FROM workbooks WHERE owner_id = ? AND id = ?").bind(ownerId, id).run();
    return json({ ok: true });
  }

  return json({ error: "Not found" }, 404);
}

function ownerFromRequest(request, url) {
  return cleanId(request.headers.get("x-find-rats-owner") || url.searchParams.get("owner") || "");
}

function requireOwner(ownerId) {
  if (!ownerId) {
    throw new Error("Owner id is required");
  }
}

function cleanId(value) {
  return String(value || "")
    .trim()
    .replace(/[^a-zA-Z0-9:_-]/g, "")
    .slice(0, 120);
}

function cleanName(value) {
  return String(value || "Untitled workbook").trim().slice(0, 90);
}

function safePayload(row) {
  const payload = safeJson(row.payload);
  return {
    id: row.id,
    name: row.name,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    ...payload,
  };
}

function safeJson(value) {
  try {
    return JSON.parse(value);
  } catch {
    return {};
  }
}

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      ...CORS_HEADERS,
      "content-type": "application/json; charset=utf-8",
    },
  });
}

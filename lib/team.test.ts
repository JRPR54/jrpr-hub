import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import { getCatalog, last4Of, roleAllowsConnector } from "./connectors";
import { demoSaveCredential, demoTeamView } from "./data/team-demo";
import { buildMessagesBody, describeServers } from "./team-payload";

describe("catálogo de conectores", () => {
  it("coincide con el mapa de roles de la migración", () => {
    const sql = readFileSync("supabase/migrations/20261202140000_equipo.sql", "utf8");
    const catalog = getCatalog();
    const map = catalog.roles
      .map((role) => {
        const ids = catalog.conectores.filter((item) => item.rol === role.id && !item.esLlave).map((item) => item.id);
        return `${role.id}=${ids.join(",")}`;
      })
      .join(" | ");
    assert.match(sql, new RegExp(`TEAM_MAP ${map.replace(/[|]/g, "\\|")}`));
    for (const connector of catalog.conectores) {
      assert.match(sql, new RegExp(`'${connector.id}'`));
    }
  });

  it("no deja mezclar un conector de publicación con guiones", () => {
    assert.equal(roleAllowsConnector("guiones", "claude-fetch"), true);
    assert.equal(roleAllowsConnector("guiones", "postiz-mcp"), false);
    assert.equal(roleAllowsConnector("edicion", "ffmpeg-skill"), true);
  });
});

describe("credenciales", () => {
  it("guarda cifrado y al cliente solo le llegan los últimos 4", () => {
    const owner = "test-owner-equipo";
    const secret = "sk-ant-prueba-wxyz";
    const saved = demoSaveCredential(owner, "anthropic", secret);
    assert.equal(saved.ok, true);
    if (!saved.ok) return;
    assert.equal(saved.last4, last4Of(secret));
    const view = demoTeamView(owner);
    const visible = JSON.stringify(view);
    assert.equal(visible.includes(secret), false);
    assert.match(visible, /wxyz/);
    const status = view.credentials.find((item) => item.connectorId === "anthropic");
    assert.deepEqual(Object.keys(status ?? {}).sort(), ["connected", "connectorId", "last4"]);
  });
});

describe("llamada a Anthropic", () => {
  it("arma mcp_servers pero la vista pública no incluye el token", () => {
    const token = "token-secreto-de-prueba";
    const body = buildMessagesBody({
      model: "claude-test",
      beta: "beta-test",
      summary: "Un guion educativo sobre el journal.",
      system: "Contenido educativo, no asesoría financiera.",
      mcpServers: [
        {
          type: "url",
          url: "https://mcp.postiz.com/mcp-oauth-dynamic",
          name: "postiz-mcp",
          authorization_token: token,
        },
      ],
    });
    assert.ok(Array.isArray(body.mcp_servers));
    const described = JSON.stringify(
      describeServers(body.mcp_servers as { type: "url"; url: string; name: string; authorization_token: string }[]),
    );
    assert.equal(described.includes(token), false);
    assert.match(described, /postiz-mcp/);
  });
});

exports.handler = async (event) => {
  const headers = {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "POST, OPTIONS"
  };
  const reply = (statusCode, body) => ({ statusCode, headers, body: JSON.stringify(body) });
  if (event.httpMethod === "OPTIONS") return { statusCode: 204, headers, body: "" };
  if (event.httpMethod !== "POST") return reply(405, { error: "Método não permitido." });

  const webhook = process.env.DISCORD_WEBHOOK_URL;
  if (!webhook) return reply(500, { error: "O recebimento ainda não foi configurado pelo responsável do site." });

  let data;
  try { data = JSON.parse(event.body || "{}"); }
  catch { return reply(400, { error: "Dados inválidos." }); }

  const questions = [
    "Por que deseja fazer parte da equipe STAFF da BAIXADARJ?",
    "O que significa ser STAFF em uma cidade de RP?",
    "Como agiria em um ticket de reclamação?",
    "Puniria um amigo que cometesse infração? Explique.",
    "O que faria ao presenciar abuso de poder de outro STAFF?",
    "Como resolveria uma discussão entre jogadores?",
    "O que é abuso de comando e por que é errado?",
    "Como reagiria a um jogador desrespeitoso durante atendimento?",
    "Como organiza seu tempo para cumprir as responsabilidades de STAFF?",
    "Por que devemos escolher você?"
  ];
  if (typeof data.nome !== "string" || !data.nome.trim() || data.nome.length > 60)
    return reply(400, { error: "Informe um nome ou nick válido." });
  const age = Number(data.idade);
  if (!Number.isInteger(age) || age < 13 || age > 99)
    return reply(400, { error: "Informe uma idade válida." });
  if (!Array.isArray(data.respostas) || data.respostas.length !== 10 ||
      data.respostas.some(a => typeof a !== "string" || !a.trim() || a.length > 500))
    return reply(400, { error: "Responda todas as 10 perguntas (máximo de 500 caracteres por resposta)." });

  const fields = [
    { name: "Nome / Nick", value: data.nome.trim().slice(0, 256), inline: true },
    { name: "Idade", value: String(age), inline: true },
    ...questions.map((q, i) => ({
      name: `${i + 1}. ${q}`.slice(0, 256),
      value: data.respostas[i].trim().slice(0, 1024),
      inline: false
    }))
  ];
  try {
    const discordRes = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username: "BAIXADARJ • WL STAFF",
        embeds: [{
          title: "📋 Nova inscrição — WL STAFF",
          color: 14096416,
          fields,
          footer: { text: "BAIXADARJ • Recrutamento STAFF" },
          timestamp: new Date().toISOString()
        }]
      })
    });
    if (!discordRes.ok) return reply(502, { error: "O Discord não aceitou o envio. Avise o responsável do site." });
    return reply(200, { ok: true });
  } catch {
    return reply(502, { error: "Falha ao conectar ao Discord. Tente novamente." });
  }
};
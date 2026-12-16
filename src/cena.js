// "Pôr na cena": os heróis da missão e os inimigos que a Mesa do Mestre (hub)
// montou viram tokens na cena aberta — o mesmo botão da extensão do Owlbear, pela
// mesma ação `cena` da API. Só ida: o PV dos inimigos segue na Mesa.
//
// Herói: token ligado ao ator que a mesa já importou (o dano nele volta ao hub
// como sempre), com o recorte redondo da Mesa.
// Inimigo: o ator do mundo com o nome da criatura, como o mestre o montou (arte,
// tamanho, tabela de ataques). Se o mundo não tem, entra um ator só com nome e
// imagem na pasta "West Marches — Inimigos"; o resto o mestre preenche à mão.
import { MOD, avisar, cfg, imagemValida, mesa } from "./comum.js";

const PASTA_INIMIGOS = "West Marches — Inimigos";

/** Sem acento e sem caixa: "Orc Guerreiro" acha "orc guerreiro". */
const chave = (s) =>
  String(s ?? "")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .trim()
    .toLowerCase();

async function pastaDosInimigos() {
  return (
    game.folders.find((p) => p.type === "Actor" && p.getFlag(MOD, "pastaInimigos")) ??
    (await Folder.create({ name: PASTA_INIMIGOS, type: "Actor", color: "#7a2a1e", flags: { [MOD]: { pastaInimigos: true } } }))
  );
}

/** O ator da criatura: o do mestre (monstro ou PNJ com o mesmo nome) vence o
 *  que este botão criou antes. Sem nenhum, cria um com nome e imagem. */
async function atorDoInimigo(tipo, img, celulas, criados) {
  const k = chave(tipo);
  const candidatos = (game.actors?.contents ?? []).filter((a) => (a.type === "monster" || a.type === "npc") && chave(a.name) === k);
  const meu = candidatos.find((a) => !a.getFlag(MOD, "inimigoMinimo"));
  const achado = meu ?? candidatos[0];
  if (achado) return achado;
  if (criados.has(k)) return criados.get(k);
  const arte = imagemValida(img) ? img : null;
  const ator = await Actor.create({
    name: tipo,
    type: "monster",
    folder: (await pastaDosInimigos()).id,
    ...(arte ? { img: arte } : {}),
    prototypeToken: { name: tipo, actorLink: false, width: celulas, height: celulas, ...(arte ? { texture: { src: arte } } : {}) },
    flags: { [MOD]: { inimigoMinimo: true } },
  });
  criados.set(k, ator);
  return ator;
}

/** Canto de cima à esquerda da casa onde cai o ponto (quadrado, hex ou sem grade). */
function casa(x, y) {
  const g = canvas.grid;
  if (typeof g.getOffset === "function" && typeof g.getTopLeftPoint === "function") return g.getTopLeftPoint(g.getOffset({ x, y }));
  return { x, y };
}

/** Cria os tokens que faltam na cena aberta. */
export async function porNaCena() {
  const cena = canvas?.scene;
  if (!cena) throw new Error("abra uma cena antes.");
  const callId = cfg("callId");
  if (!callId) throw new Error("escolha a missão antes (/wm).");
  const r = await mesa("cena", { callId });
  const herois = r.herois ?? [];
  const inimigos = r.inimigos ?? [];

  const tokens = cena.tokens.contents;
  const heroisNaCena = new Set(tokens.map((t) => t.actor?.getFlag(MOD, "heroId")).filter(Boolean));
  const inimigosNaCena = new Set(
    tokens
      .map((t) => t.getFlag(MOD, "inimigo"))
      .filter((m) => m?.callId === callId)
      .map((m) => m.id),
  );

  const semAtor = [];
  const fichas = [];
  for (const h of herois) {
    if (heroisNaCena.has(h.id)) continue;
    const ator = game.actors.find((a) => a.getFlag(MOD, "heroId") === h.id);
    if (!ator) {
      semAtor.push(h.nome);
      continue;
    }
    fichas.push({ ator, linha: 0, nome: h.nome, img: imagemValida(h.img) ? h.img : null, flags: {} });
  }
  const criados = new Map();
  for (const i of inimigos) {
    if (inimigosNaCena.has(i.id)) continue;
    const celulas = Math.min(4, Math.max(1, Number(i.celulas) || 1));
    const tipo = i.tipo || String(i.nome ?? "").replace(/\s+\d+$/, "") || "Inimigo";
    const ator = await atorDoInimigo(tipo, i.img, celulas, criados);
    fichas.push({ ator, linha: 1, nome: i.nome, img: null, flags: { [MOD]: { inimigo: { callId, id: i.id } } } });
  }
  const jaEstavam = herois.length + inimigos.length - fichas.length - semAtor.length;
  if (!fichas.length) return { postos: 0, jaEstavam, semAtor };

  // No meio da tela: heróis numa fileira, inimigos abaixo, uma casa de folga.
  const tam = canvas.grid.size || 100;
  const meio = canvas.stage.pivot;
  const dados = [];
  const maiorHeroi = Math.max(1, ...fichas.filter((f) => f.linha === 0).map((f) => f.ator.prototypeToken?.width || 1));
  const temHerois = fichas.some((f) => f.linha === 0);
  for (const linha of [0, 1]) {
    const daLinha = fichas.filter((f) => f.linha === linha);
    if (!daLinha.length) continue;
    const largura = daLinha.reduce((s, f) => s + (f.ator.prototypeToken?.width || 1) + 1, -1) * tam;
    let x = meio.x - largura / 2;
    const y = meio.y - tam / 2 + (linha === 1 && temHerois ? (maiorHeroi + 1) * tam : 0);
    for (const f of daLinha) {
      const lado = f.ator.prototypeToken?.width || 1;
      const p = casa(x + tam / 2, y + tam / 2);
      const doc = await f.ator.getTokenDocument({ x: p.x, y: p.y, name: f.nome, flags: f.flags });
      const obj = doc.toObject();
      if (f.img) obj.texture = { ...obj.texture, src: f.img };
      dados.push(obj);
      x += (lado + 1) * tam;
    }
  }
  await cena.createEmbeddedDocuments("Token", dados);
  return { postos: dados.length, jaEstavam, semAtor };
}

/** O botão: faz e avisa. */
export async function porNaCenaComAviso() {
  try {
    const { postos, jaEstavam, semAtor } = await porNaCena();
    const partes = [postos ? `${postos} token(s) na cena` : "nada novo para pôr", jaEstavam ? `${jaEstavam} já estavam` : ""].filter(Boolean);
    avisar(`${partes.join(". ")}.`);
    if (semAtor.length) avisar(`${semAtor.join(", ")} ainda não chegou do hub (ou foi excluído desta mesa): ficou de fora.`, "warn");
  } catch (e) {
    avisar(e.message, "error");
  }
}

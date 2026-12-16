// "Enviar bestiário ao hub": os monstros e PNJs DESTE MUNDO (os traduzidos —
// os compêndios do sistema estão em inglês) vão para a Mesa do Mestre do hub,
// com PV, armadura, Ferocidade e a tabela de ataques. O hub guarda em
// `bestiario/{tipo-nome}` (só mestre lê) — ver functions/src/bestiario.ts.
//
// Campos do sistema dragonbane (github.com/pafvel/dragonbane, modules/data/actors):
//   monstro: hitPoints.max, armor, ferocity.{base,value}, size, movement.{base,value},
//            traits (HTML), attackTable (UUID de uma RollTable);
//   PNJ:     hitPoints.max, willPoints.max, movement, traits, damageBonus.{str,agl}.value,
//            perícias/armas/habilidades/armadura/elmo como itens (skill/weapon/ability/armor/helmet).
import { avisar, mesa } from "./comum.js";

const LOTE = 60;

/** HTML do Foundry → texto corrido. Os links de conteúdo (@UUID[…]{Rótulo},
 *  [[/r 1d6]]) viram só o rótulo/fórmula. */
function semHtml(html) {
  // DOMParser não executa nada (um <img onerror> no texto do ator rodaria na
  // sessão do mestre, que guarda a chave do hub). Fim de bloco vira espaço:
  // "<p>Mordida</p><p>O monstro…</p>" não pode virar "MordidaO monstro…".
  const limpo = String(html ?? "").replace(/<\/(p|div|li|h\d|tr)>|<br\s*\/?>/gi, "$& ");
  const doc = new DOMParser().parseFromString(limpo, "text/html");
  return (doc.body.textContent ?? "")
    .replace(/@\w+\[[^\]]*\]\{([^}]*)\}/g, "$1")
    .replace(/@\w+\[([^\]]*)\]/g, "$1")
    .replace(/\[\[\/?\w*\s*([^\]]*)\]\]/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

/** A tabela de ataques do monstro. O ator traduzido no mundo às vezes ainda
 *  aponta para a tabela do compêndio (em inglês): se houver no mundo uma tabela
 *  com o mesmo nome, ela vence. */
async function tabelaDeAtaques(ator) {
  const uuid = ator.system?.attackTable;
  if (!uuid) return null;
  const t = await fromUuid(uuid).catch(() => null);
  if (!t) return null;
  if (t.pack) return game.tables?.getName(t.name) ?? t;
  return t;
}

/** Uma linha da tabela: no v12 o texto está em `text`; do v13 em diante, em
 *  `name` + `description`. */
function textoDaLinha(r) {
  const nome = semHtml(r.name ?? "");
  const desc = semHtml(r.description ?? (r.name ? "" : r.text) ?? "");
  if (nome && desc && !desc.startsWith(nome)) return `${nome}: ${desc}`;
  return desc || nome;
}

/** Armadura como o sistema calcula (actor.getArmorValue): armadura e elmo
 *  usados (`rating`) e, no monstro, também `system.armor`. Sem tipo de dano,
 *  sem o bônus contra um tipo. Antes só o `system.armor` do monstro ia, e todo
 *  PNJ chegava ao hub com armadura 0. */
function armaduraDe(ator) {
  try {
    const v = Number(ator.getArmorValue?.());
    if (Number.isFinite(v)) return v;
  } catch (e) {
    console.warn(`[West Marches] armadura de ${ator.name}`, e);
  }
  return Number(ator.system?.armor) || 0;
}

async function criaturaDe(ator) {
  const s = ator.system ?? {};
  const itens = ator.items?.contents ?? [];
  const base = {
    tipo: ator.type,
    nome: ator.name,
    img: ator.img,
    pv: s.hitPoints?.max ?? s.hitPoints?.value,
    armadura: armaduraDe(ator),
    movimento: s.movement?.base ?? s.movement?.value ?? null,
    tracos: semHtml(s.traits || s.description),
    habilidades: itens.filter((i) => i.type === "ability").map((i) => i.name),
    pericias: itens
      .filter((i) => i.type === "skill" && Number(i.system?.value) > 0)
      .map((i) => ({ nome: i.name, valor: Number(i.system.value) })),
    armas: itens
      .filter((i) => i.type === "weapon")
      .map((i) => ({ nome: i.name, dano: String(i.system?.damage ?? ""), alcance: String(i.system?.range ?? "") })),
  };
  if (ator.type === "npc") {
    const db = [s.damageBonus?.str?.value && `FOR ${s.damageBonus.str.value}`, s.damageBonus?.agl?.value && `AGL ${s.damageBonus.agl.value}`];
    return { ...base, pd: s.willPoints?.max ?? null, ferocidade: 1, danoBonus: db.filter(Boolean).join(" · ") };
  }
  const t = await tabelaDeAtaques(ator);
  const ataques = (t?.results?.contents ?? [])
    .map((r) => ({ de: r.range?.[0], ate: r.range?.[1], texto: textoDaLinha(r) }))
    .filter((a) => a.texto);
  return {
    ...base,
    ferocidade: s.ferocity?.base ?? s.ferocity?.value ?? 1,
    tamanho: s.size ?? "",
    dado: String(t?.formula || "1d6").replace(/\s/g, ""),
    ataques,
  };
}

/** Manda todos os monstros e PNJs do mundo. Devolve quantos o hub gravou. */
export async function enviarBestiario() {
  const atores = (game.actors?.contents ?? []).filter((a) => a.type === "monster" || a.type === "npc");
  if (!atores.length) {
    avisar("nenhum monstro ou PNJ neste mundo para enviar.", "warn");
    return 0;
  }
  const criaturas = [];
  for (const a of atores) {
    try {
      criaturas.push(await criaturaDe(a));
    } catch (e) {
      console.warn(`[West Marches] bestiário: ${a.name}`, e);
    }
  }
  let gravadas = 0;
  for (let i = 0; i < criaturas.length; i += LOTE) {
    const r = await mesa("bestiario", { criaturas: criaturas.slice(i, i + LOTE) });
    gravadas += Number(r.gravadas ?? 0);
  }
  return gravadas;
}

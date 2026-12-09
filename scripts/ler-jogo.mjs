// Lê (somente leitura) o repositório do jogo em ./jogo e gera os dados da
// composição "ApresentacaoJogo" em public/jogo/ (pasta ignorada pelo git).
// Uso: node scripts/ler-jogo.mjs   (JOGO_DIR muda a pasta de origem)
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const origem = resolve(process.env.JOGO_DIR ?? "jogo");
const destino = resolve("public/jogo");

if (!existsSync(origem)) {
  console.error(`Pasta do jogo não encontrada: ${origem}`);
  process.exit(1);
}
mkdirSync(destino, { recursive: true });

const ler = (arquivo) => {
  const caminho = join(origem, arquivo);
  return existsSync(caminho) ? readFileSync(caminho, "utf8") : "";
};
const limpar = (texto) =>
  texto
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1") // links markdown -> texto
    .replace(/[`*_]/g, "")
    .replace(/\s+/g, " ")
    .trim();

// README: título e primeiro parágrafo
const readme = ler("README.md");
const titulo = limpar(readme.match(/^#\s+(.+)$/m)?.[1] ?? "Formula Team Manager");
const paragrafos = readme
  .split(/\n\s*\n/)
  .map((p) => p.trim())
  .filter((p) => p && !p.startsWith("#") && !p.startsWith("|") && !p.startsWith("```"));
const descricao = limpar(paragrafos[0] ?? "");

// CHANGELOG: versão mais recente e os títulos em negrito das novidades
const changelog = ler("CHANGELOG.md");
const cabecalho = changelog.match(/^##\s+([\d.]+):\s*(.+)$/m);
const versao = cabecalho?.[1] ?? "";
const tituloVersao = limpar(cabecalho?.[2] ?? "");
const blocoVersao = changelog.split(/^##\s+/m)[1] ?? "";
const novidades = [...blocoVersao.matchAll(/^- \*\*\[([^\]]+)\]\s*([^*]+?)\*\*/gm)]
  .slice(0, 4)
  .map((m) => ({ tipo: limpar(m[1]), titulo: limpar(m[2]).replace(/\.$/, "") }));

// Tema: variáveis do styles.css (primeiro bloco = tema padrão)
const css = ler("src/styles.css");
const variavel = (nome, padrao) => css.match(new RegExp(`--${nome}:\\s*(#[0-9a-fA-F]{3,8})\\s*;`))?.[1] ?? padrao;
const tema = {
  fundo: variavel("background", "#0c0d0f"),
  texto: variavel("foreground", "#f1f2f4"),
  cartao: variavel("card", "#141518"),
  destaque: variavel("team", "#e10600"),
  textoDestaque: variavel("primary-text", "#ef7e7a"),
  apoio: variavel("muted-foreground", "#a6abb3"),
};

// Imagens públicas do jogo
const imagens = {};
for (const [chave, arquivo] of [
  ["capa", "public/img/hero-garage.webp"],
  ["icone", "public/icone-512.png"],
]) {
  const caminho = join(origem, arquivo);
  if (existsSync(caminho)) {
    const nome = arquivo.split("/").pop();
    copyFileSync(caminho, join(destino, nome));
    imagens[chave] = `jogo/${nome}`;
  }
}

const dados = { titulo, descricao, versao, tituloVersao, novidades, tema, imagens };
writeFileSync(join(destino, "dados.json"), JSON.stringify(dados, null, 2) + "\n");
console.log("Dados do jogo gerados em public/jogo/dados.json");
console.log(JSON.stringify(dados, null, 2));

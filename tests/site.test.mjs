import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("não expõe placeholders ou métricas não confirmadas", async () => {
  const files = ["src/pages/Home.jsx", "src/pages/SocioCooperado.jsx", "src/pages/Privacidade.jsx", "src/data/site.js"];
  const content = (await Promise.all(files.map(file => readFile(file, "utf8")))).join("\n");
  assert.doesNotMatch(content, /INFORMAÇÃO A CONFIRMAR|Toneladas recicladas|Famílias beneficiadas/);
});
test("rotas essenciais e 404 existem", async () => {
  const app = await readFile("src/App.jsx", "utf8");
  for (const route of ["/condominio", "/educacao-ambiental", "/materiais-reciclaveis", "/privacidade", "*"]) assert.match(app, new RegExp(`path=\\"${route.replace("*", "\\*")}\\"`));
});
test("estilos globais são carregados na entrada do site", async () => {
  const main = await readFile("src/main.jsx", "utf8");
  assert.match(main, /import ["']\.\/styles\/style\.css["']/);
});
test("efeitos estão ligados e respeitam quem pede menos movimento", async () => {
  const app = await readFile("src/App.jsx", "utf8");
  assert.match(app, /<Efeitos \/>/);
  const efeitos = await readFile("src/components/Efeitos.jsx", "utf8");
  assert.match(efeitos, /prefers-reduced-motion/);
  const css = await readFile("src/styles/style.css", "utf8");
  assert.match(css, /html\.efeitos \.revelar \{/);
});
test("seção Nosso impacto tem 3 números e o período de referência", async () => {
  const { impacto } = await import("../src/data/impacto.js");
  assert.equal(impacto.numeros.length, 3);
  assert.match(impacto.periodo, /outubro de 2025 a setembro de 2026/);
  const home = await readFile("src/pages/Home.jsx", "utf8");
  assert.match(home, /Nosso impacto/);
});
test("formulário informa revisão e política de privacidade", async () => {
  const form = await readFile("src/components/WhatsAppForm.jsx", "utf8");
  assert.match(form, /revisar/); assert.match(form, /\/privacidade/); assert.match(form, /role="alert"/);
});

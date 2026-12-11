// Cartão de apresentação de Luciano Alves Bucci em JavaScript.
// Rode com: node luciano.js

const perfil = {
  nome: "Luciano Alves Bucci",
  github: "https://github.com/Luciano47",
  temas: [
    "Segurança de dados",
    "Ciência de dados",
    "Python",
    "PHP",
    "C++",
    "JavaScript e Node",
  ],
  projetos: [
    { nome: "analisador-logs-seguranca", linguagem: "Python" },
    { nome: "seguran-a-PHP", linguagem: "PHP" },
    { nome: "php-security-scanner", linguagem: "PHP" },
    { nome: "monitor-integridade-arquivos-cpp", linguagem: "C++" },
    { nome: "financas-pessoais", linguagem: "Python" },
    { nome: "meu-blog--java-js", linguagem: "HTML/CSS/JS" },
  ],
};

function contarPorLinguagem(projetos) {
  const contagem = {};
  for (const projeto of projetos) {
    contagem[projeto.linguagem] = (contagem[projeto.linguagem] || 0) + 1;
  }
  return contagem;
}

function montarCartao(p) {
  const linhas = [
    "========================================",
    `  ${p.nome}`,
    `  GitHub: ${p.github}`,
    "----------------------------------------",
    "  Temas de estudo:",
    ...p.temas.map((tema) => `   - ${tema}`),
    "----------------------------------------",
    "  Projetos em destaque:",
    ...p.projetos.map((pr) => `   - ${pr.nome} (${pr.linguagem})`),
    "========================================",
  ];
  return linhas.join("\n");
}

function autoteste() {
  const assert = require("node:assert/strict");
  assert.equal(perfil.nome, "Luciano Alves Bucci");
  assert.ok(perfil.github.includes("Luciano47"));
  assert.ok(perfil.temas.length >= 4);
  const contagem = contarPorLinguagem(perfil.projetos);
  assert.equal(contagem["PHP"], 2);
  assert.equal(contagem["Python"], 2);
  const cartao = montarCartao(perfil);
  assert.ok(cartao.includes("Luciano Alves Bucci"));
  assert.ok(cartao.includes("analisador-logs-seguranca"));
  console.log("TESTE OK");
}

console.log(montarCartao(perfil));
console.log("\nProjetos por linguagem:", contarPorLinguagem(perfil.projetos));
autoteste();

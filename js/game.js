/* ============================================================
   DESTINY LIFE — CREATING YOUR DESTINY
   ============================================================
   Arquivo: game.js
   Versão: 1.0.0
   Responsabilidade: Motor lógico e regras de negócio do jogo
   ============================================================ */

/* ------------------------------------------------------------
   Criação da roda do destino
   ------------------------------------------------------------ */
function criarRoda(pretendentes, cidades) {
  const filhos = gerarCaixasFilhos();

  return [
    ...pretendentes.map((nome) => ({
      tipo: "pretendente",
      valor: nome,
      eliminado: false,
    })),

    ...cidades.map((nome) => ({
      tipo: "cidade",
      valor: nome,
      eliminado: false,
    })),

    ...filhos.map((numero) => ({
      tipo: "filhos",
      valor: numero,
      eliminado: false,
    })),

    ...STATUS.map((status) => ({
      tipo: "status",
      valor: status,
      eliminado: false,
    })),
  ];
}

/* Recuperação dos elementos ativos */
function obterItensAtivos(roda) {
  return roda.filter((item) => !item.eliminado);
}

/* Contagem dos elementos ativos por categoria */
function contarAtivosPorTipo(roda, tipo) {
  return obterItensAtivos(roda).filter((item) => item.tipo === tipo).length;
}

/* Proteção do último sobrevivente da categoria */
function podeEliminar(item, roda) {
  return !item.eliminado && contarAtivosPorTipo(roda, item.tipo) > 1;
}
/* Verificação da condição de encerramento */
function jogoFinalizado(roda) {
  return (
    contarAtivosPorTipo(roda, "pretendente") === 1 &&
    contarAtivosPorTipo(roda, "cidade") === 1 &&
    contarAtivosPorTipo(roda, "filhos") === 1 &&
    contarAtivosPorTipo(roda, "status") === 1
  );
}
/* Busca circular pelo próximo elemento eliminável */
function encontrarProximoEliminavel(ativos, indiceInicial, roda) {
  for (let i = 0; i < ativos.length; i++) {
    const indice = (indiceInicial + i) % ativos.length;

    if (podeEliminar(ativos[indice], roda)) {
      return ativos[indice];
    }
  }

  throw new Error("Nenhum elemento disponível para eliminação.");
}

/* logica de eliminação, Motor principal de eliminação */

function eliminarAteSobrarQuatro(roda, idade) {
  let indiceAtual = idade - 1;

  // Histórico que registra a ordem das eliminações
  const historicoEliminacoes = [];

  while (!jogoFinalizado(roda)) {
    const ativos = obterItensAtivos(roda);
    const indice = indiceAtual % ativos.length;

    const item = encontrarProximoEliminavel(ativos, indice, roda);

    item.eliminado = true;

    // Registra o elemento eliminado
    historicoEliminacoes.push({
      tipo: item.tipo,
      valor: item.valor,
    });

    indiceAtual = ativos.indexOf(item) + idade - 1;
  }

  return historicoEliminacoes;
}

/*Recuperação dos sobreviventes */
function obterResultadoFinal(roda) {
  const ativos = obterItensAtivos(roda);

  return ativos;
}

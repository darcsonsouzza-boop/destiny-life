/* ============================================================
   DESTINY LIFE — CREATING YOUR DESTINY
   ============================================================
   Arquivo: app.js
   Versão: 1.0.0
   Responsabilidade: Controle da interface, eventos,
   validações, animações e integração com o motor lógico
   ============================================================ */

   /* ------------------------------------------------------------
   Referências aos elementos da interface
   ------------------------------------------------------------ */
const mensagemErro = document.getElementById("mensagemErro");
const textoNarrativa = document.getElementById("textoNarrativa");

const btnDestino = document.getElementById("btnDestino");
const btnStartDestino = document.getElementById("btnStartDestino");
const btnJogarNovamente = document.getElementById("btnJogarNovamente");

/* ------------------------------------------------------------
   Controle de navegação entre telas
   ------------------------------------------------------------ */

function mostrarTelas(nomeTela) {
  const telas = document.querySelectorAll("section");

  for (const tela of telas) {
    tela.classList.remove("ativa");
  }

  document.getElementById(nomeTela).classList.add("ativa");
}

/* Validações dos dados do jogador*/
function validarIdade(idade) {
  return Number.isInteger(idade) && idade >= 18 && idade < 80;
}

/* Validação dos nomes de pretendentes e cidades */
function validarLista(lista) {
  return lista.every((item) => {
    const valor = item.trim();

    return valor !== "" && !/\d/.test(valor);
  });
}
//recepcionista de erro
function mostrarErro(mensagem) {
  mensagemErro.textContent = mensagem;
}

// terceira tela do universo do jogo

/* Montagem da Roda do Destino */
function montarPalco(idade, roda) {
  document.getElementById("idadeDestino").textContent = idade;

  const categorias = {
    pretendente: "palcoPretendente",
    cidade: "palcoCidade",
    filhos: "filho",
    status: "status",
  };

  for (const [tipo, prefixo] of Object.entries(categorias)) {
    const itens = roda.filter((item) => item.tipo === tipo);

    itens.forEach((item, indice) => {
      document.getElementById(
        `${prefixo}${indice + 1}`
      ).textContent = item.valor;
    });
  }
}

/* ------------------------------------------------------------
  Inicialização da partida. Descobrir Destino
   ------------------------------------------------------------ */


btnDestino.addEventListener("click", () => {
  // Limpa mensagens de validação anteriores
  mostrarErro("");

  // Validação da idade
  const idade = Number(document.getElementById("idade").value);

  if (!validarIdade(idade)) {
    mostrarErro("Digite uma idade inteira entre 18 e 79 anos.");
    return;
  }

  // Captura dos pretendentes
  const pretendentes = [1, 2, 3].map(
    (indice) => document.getElementById(`pretendente${indice}`).value.trim()
  );

  // Captura das cidades
  const cidades = [1, 2, 3].map(
    (indice) => document.getElementById(`cidade${indice}`).value.trim()
  );

  // Validação dos pretendentes
  if (!validarLista(pretendentes)) {
    mostrarErro("Preencha todos os pretendentes");
    return;
  }

  // Validação das cidades
  if (!validarLista(cidades)) {
    mostrarErro("Preencha todas as cidades");
    return;
  }

  /* Montagem da Roda do Destino */

  const roda = criarRoda(pretendentes, cidades);

  const historico = eliminarAteSobrarQuatro(roda, Number(idade));

  const resultado = obterResultadoFinal(roda);


  montarPalco(idade, roda);
  //musica de suspense
  if (TRILHAS_ATIVAS) {
    musicaDestino.currentTime = 0;
    musicaDestino.play().catch(console.error);
  }

  /* Transição para a tela de preparação */
  textoNarrativa.classList.remove("mostrar");

  mostrarTelas("telaConsultando");
  //mostrar narrativa após 1 segundo
  setTimeout(() => {
    textoNarrativa.classList.add("mostrar");
  }, 1000);

  //exibição da roda do destino
  setTimeout(() => {
    mostrarTelas("telaAnimacao");
  }, 4000);

 /* Botão de start */
  btnStartDestino.onclick = () => {
    btnStartDestino.disabled = true;

    if (!contextoAudio) {
      contextoAudio = new AudioContext();
    }

    contextoAudio.resume().catch(console.error);

    executarEliminacoes(historico, Number(idade), resultado);
  };
});

/* Localização dos elementos ativos no palco */
function localizarElementoDoPalco(item) {
  const seletores = {
    pretendente: ".pretendente",
    cidade: ".cidade",
    filhos: ".filho",
    status: ".status",
  };

  const seletor = seletores[item.tipo];

  if (!seletor) {
    console.warn("Categoria não reconhecida:", item.tipo);
    return null;
  }

  const elementos = document.querySelectorAll(seletor);

  const elementoEncontrado = [...elementos].find(
    (elemento) =>
      elemento.textContent.trim() === String(item.valor).trim() &&
      !elemento.classList.contains("elemento-eliminado"),
  );

  return elementoEncontrado || null;
}
/*------------------------------------------------------
 Gerenciamento das trilhas sonoras e efeitos sonoros
 ----------------------------------------------------*/
 /* Configuração das trilhas sonoras opcionais */

 const TRILHAS_ATIVAS = false;

 const musicaDestino = new Audio();
 const musicaOraculo = new Audio();

 if (TRILHAS_ATIVAS) {
   musicaDestino.src = "assets/audio/cinematic-piano.mp3";

   musicaOraculo.src =
     "assets/audio/alex-morgan-neon-synthwave-drive.mp3";
 }

 musicaDestino.loop = true;
 musicaDestino.volume = 0.1;

 musicaOraculo.volume = 0.35;

/* Efeitos sonoros de eliminação. */
let contextoAudio;

/* sincronização da musica */
function pararMusicaDestino() {

  if (!TRILHAS_ATIVAS) return;

  const volumeInicial = musicaDestino.volume;
  const duracao = 2000;
  const intervalo = 50;

  let tempoDecorrido = 0;

  const fadeOut = setInterval(() => {
    tempoDecorrido += intervalo;

    const progresso = Math.min(tempoDecorrido / duracao, 1);

    musicaDestino.volume = volumeInicial * (1 - progresso);

    if (progresso >= 1) {
      clearInterval(fadeOut);
      musicaDestino.pause();
      musicaDestino.currentTime = 0;
      musicaDestino.volume = volumeInicial;
    }
  }, intervalo);
}


function tocarSomEliminacao() {
  if (!contextoAudio || contextoAudio.state !== "running") {
    return;
  }

  const agora = contextoAudio.currentTime;

  const oscilador = contextoAudio.createOscillator();
  const volume = contextoAudio.createGain();
  const filtro = contextoAudio.createBiquadFilter();

  // Timbre mais profundo
  oscilador.type = "triangle";

  // Frequência descendente
  oscilador.frequency.setValueAtTime(280, agora);
  oscilador.frequency.exponentialRampToValueAtTime(75, agora + 0.45);

  // Suaviza as frequências agudas
  filtro.type = "lowpass";
  filtro.frequency.value = 650;

  // Entrada suave e desaparecimento gradual
  volume.gain.setValueAtTime(0.001, agora);
  volume.gain.exponentialRampToValueAtTime(0.09, agora + 0.035);
  volume.gain.exponentialRampToValueAtTime(0.001, agora + 0.5);

  oscilador.connect(filtro);
  filtro.connect(volume);
  volume.connect(contextoAudio.destination);

  // Liberação das conexões após o término do efeito sonoro
oscilador.onended = () => {
  oscilador.disconnect();
  filtro.disconnect();
  volume.disconnect();
};

// Reprodução do efeito sonoro
oscilador.start(agora);
oscilador.stop(agora + 0.5);
}

/* Execução das rodadas. */
function aplicarEliminacao(item) {
  const elemento = localizarElementoDoPalco(item);

  if (!elemento) {
    console.warn("Elemento não encontrado:", item);
    return;
  }

  elemento.classList.add("elemento-eliminado");
  //efeito sonoro sincronizado
  tocarSomEliminacao();
}

/*animar conatador*/
let intervaloContadorIdade = null;

/* Animação do contador da idade */
function animarContadorIdade(idade, duracao) {
  clearInterval(intervaloContadorIdade);

  const contador = document.getElementById("idadeDestino");
  const intervaloPorNumero = duracao / idade;

  let numeroAtual = 0;

  intervaloContadorIdade = setInterval(() => {
    numeroAtual++;

    contador.textContent = numeroAtual;

    if (numeroAtual >= idade) {
      clearInterval(intervaloContadorIdade);
      intervaloContadorIdade = null;
    }
  }, intervaloPorNumero);
}


function executarEliminacoes(historico, idade, resultado) {
  let rodadaAtual = 0;

  const duracaoRodada = 1500;

  const contadorRodadas = document.getElementById("contadorRodadas");

  contadorRodadas.textContent = `0 / ${historico.length}`;


  animarContadorIdade(idade, duracaoRodada);
  iniciarRoleta();

  const intervalo = setInterval(() => {
    const item = historico[rodadaAtual];

// Encerra a contagem da rodada atual
clearInterval(intervaloContadorIdade);
intervaloContadorIdade = null;

// Garante a exibição da idade final
document.getElementById("idadeDestino").textContent = idade;

pararRoleta();
aplicarEliminacao(item);

    rodadaAtual++;

    contadorRodadas.textContent = `${rodadaAtual} / ${historico.length}`;

    if (rodadaAtual >= historico.length) {
      clearInterval(intervalo);

      pararMusicaDestino();
      // Aguarda o fade-out da música terminar
      setTimeout(() => {
        if (TRILHAS_ATIVAS) {
          musicaOraculo.currentTime = 2;

          musicaOraculo.play().catch((erro) => {
            console.log("Reprodução bloqueada:", erro);
          });
        }



        mostrarTelas("telaResultado");
      }, 2000);

      mostrarResultadoFinal(resultado, idade);

      return;
    }

    // Inicia a próxima rodada
    animarContadorIdade(idade, duracaoRodada);
    iniciarRoleta();
  }, duracaoRodada);
}

/* Controle da roleta */
function iniciarRoleta() {
  const roleta = document.getElementById("roletaDestino");
  roleta.classList.add("girando");
}

function pararRoleta() {
  const roleta = document.getElementById("roletaDestino");
  roleta.classList.remove("girando");
}

/* Revelação da narrativa final.*/
async function mostrarResultadoFinal(resultado, idade) {
  const valores = {};

  for (const item of resultado) {
    valores[item.tipo] = item.valor;
  }

  const quantidadeFilhos = valores.filhos;

const descricaoFilhos =
  quantidadeFilhos === 1 ? "filho" : "filhos";

const frases = [
  "E assim, depois de tantas voltas, o destino finalmente revelou seus segredos...",

  `Aos ${idade} anos, o amor encontrará seu caminho até ${valores.pretendente}.`,

  `Em ${valores.cidade}, uma nova história começará. A vida lhe reservará ${quantidadeFilhos} ${descricaoFilhos},`,

  `trazendo novos capítulos à sua jornada. E vocês viverão como ${valores.status}.`,

  "Fim de um capítulo. Início de uma nova história."
];

  const pagina = document.getElementById("fraseFinal");

  pagina.textContent = "";

  // Pequena pausa antes da revelação
  await new Promise((resolve) => setTimeout(resolve, 800));

  for (const frase of frases) {
    for (const letra of frase) {
      pagina.textContent += letra;

      await new Promise((resolve) => setTimeout(resolve, 45));
    }

    pagina.textContent += "\n\n";

    // Pausa dramática entre os parágrafos
    await new Promise((resolve) => setTimeout(resolve, 1000));
  }
  // O Oráculo terminou sua revelação
  const btn = document.getElementById("btnJogarNovamente");
  btn.style.display = "block";
  btn.classList.add("brilhando");
}

/* Reinicialização da partida */



btnJogarNovamente.addEventListener("click", () => {
  // Interrompe a trilha da tela final
  if (TRILHAS_ATIVAS) {
    musicaOraculo.pause();
    musicaOraculo.currentTime = 0;
  }

  // Remove o brilho do botão
  btnJogarNovamente.style.display = "none";
  btnJogarNovamente.classList.remove("brilhando");

  // Limpa os dados do formulário
  const camposFormulario = [
    "idade",
    "pretendente1",
    "pretendente2",
    "pretendente3",
    "cidade1",
    "cidade2",
    "cidade3",
  ];

  camposFormulario.forEach((id) => {
    document.getElementById(id).value = "";
  });

  // Limpa possíveis mensagens de validação
  mostrarErro("");

  // Retorna à primeira tela
  resetarRodaDestino();
  mostrarTelas("telaFormulario");
});

//restauração da roda do destino
/* Reinicialização da Roda do Destino */
function resetarRodaDestino() {
  // Encerra qualquer contagem anterior
  clearInterval(intervaloContadorIdade);
  intervaloContadorIdade = null;

  // Restaura os elementos do palco
  const cartas = document.querySelectorAll(
    ".pretendente, .cidade, .filho, .status"
  );

  cartas.forEach((carta) => {
    carta.classList.remove(
      "elemento-eliminado",
      "elemento-sobrevivente"
    );
  });

  // Restaura os controles e contadores
  btnStartDestino.disabled = false;

  document.getElementById("contadorRodadas").textContent = "0 / 8";
  document.getElementById("idadeDestino").textContent = "0";
  document.getElementById("fraseFinal").textContent = "";

  pararRoleta();
}

/* Transição da Sphash screen */

window.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    mostrarTelas("telaFormulario");
  }, 3000);
});

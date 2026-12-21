//Resp; Dados Fixos

/* ============================================================
   DESTINY LIFE — CREATING YOUR DESTINY
   ============================================================
   Arquivo: data.js
   Versão: 1.0.0
   Responsabilidade: Dados fixos e geração de valores aleatórios
   ============================================================ */

/* ------------------------------------------------------------
   Dados fixos do jogo
   ------------------------------------------------------------ */

   const STATUS = Object.freeze(["Pobres", "Ricos", "Milionários"]);

   const FILHOS_POSSIVEIS = Object.freeze([1, 2, 3]);

/* ------------------------------------------------------------
   Geração das caixas misteriosas
   ------------------------------------------------------------ */

   function gerarCaixasFilhos() {
    const numeros = [...FILHOS_POSSIVEIS];
  
    for (let i = numeros.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
  
      [numeros[i], numeros[j]] = [numeros[j], numeros[i]];
    }
  
    return numeros;
  }
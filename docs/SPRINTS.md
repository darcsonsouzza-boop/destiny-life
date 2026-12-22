#  Destiny Life

- É Um simulador de destinos desenvolvido para praticar JavaScript, HTML, CSS e Engenharia de Software.

---

##  Sobre o projeto

Destiny Life é um projeto desenvolvido com o objetivo de praticar desenvolvimento Front-end através da construção de uma aplicação interativa.

O projeto simula diferentes cenários de vida a partir das escolhas e informações fornecidas pelo usuário.

Além do aspecto divertido da aplicação, o principal objetivo é colocar em prática conceitos de programação, organização de código e boas práticas de desenvolvimento.

---

##  Objetivos do projeto

- Praticar JavaScript na construção de aplicações reais.
- Aprender manipulação do DOM.
- Desenvolver lógica de programação.
- Aplicar boas práticas de Engenharia de Software.
- Evoluir o projeto através de Sprints.

---

##  Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript (ES6)
- Git
- GitHub
- Lucide Icons
- Web Audio API
- DOM API
### Estrutura de diretórios

```
DestinyLife-Public/
├── assets/
│   ├── audio/
|   |    └── README.md
|   └── img/
|
├── css/
│   └── style.css
├── docs/
│   ├── screenshots/
│   │   ├── 01-splash-screen.webp
│   │   ├── 02-formulario.webp
│   │   ├── 03-preparacao.webp
│   │   ├── 04-roda-do-destino.webp
│   │   └── 05-resultado-final.webp
│   ├── CREDITOS.md
│   ├── SPRINTS.md
│   └── TESTES.md
├── js/
│   ├── app.js
│   ├── data.js
│   └── game.js
├── .gitignore
|── CHANGELOG.md
├── index.html
├── LICENSE
├── NOTICE.md
└── README.md
```
---

## Funcionalidades atuais

- Cadastro de idade
- Cadastro de pretendentes
- Cadastro de cidades
- Sorteio do destino
- Exibição dinâmica dos resultados
- Sistema de validação
- Mensagens de erro na própria interface
- Código refatorado para reutilização de funções

---

## Conceitos praticados

- Variáveis
- Condições (`if`)
- Laços (`for`)
- Arrays
- Objetos
- Funções
- Manipulação do DOM
- Eventos
- Validação de formulários
- Refatoração
- UX (Experiência do Usuário)

---

## Sprint 01

### Objetivo

Criar a estrutura inicial do projeto.

### Concluído

- Organização dos arquivos.
- Estrutura HTML.
- Primeira versão da Engine.

### Aprendizados

- Organização de projetos.
- Separação entre HTML, CSS e JavaScript.

---

## Sprint 02

### Objetivo

Implementar o sistema de sorteios.

### Concluído

- Utilização de arrays.
- Uso do Math.random().
- Primeiros resultados dinâmicos.

### Aprendizados

- Arrays.
- Objetos.
- Sorteios.

---

## Sprint 03

### Objetivo

Exibir os resultados na página.

### Concluído

- Integração entre JavaScript e HTML.
- Atualização dinâmica dos resultados.

### Aprendizados

- Manipulação do DOM.
- textContent.
- getElementById().

---

## Sprint 04

### Objetivo

Criar o sistema de validações.

### Concluído

- Validação da idade.
- Validação dos pretendentes.
- Validação das cidades.

### Aprendizados

- Estruturas condicionais.
- Fluxo de execução.
## Sprint 05

### Objetivo

Refatorar o sistema de validação.

### Concluído

- Criação da função validarLista().
- Remoção de código duplicado.
- Simplificação da arquitetura.

### Aprendizados

- Reutilização de código.
- Refatoração.
- Single Responsibility.

## Sprint 06

### Objetivo

Melhorar a experiência do usuário.

### Concluído

- Remoção dos alert().
- Sistema de mensagens integrado à página.
- Limpeza automática das mensagens.

### Aprendizados

- Manipulação do DOM.
- UX.
- Separação entre interface e lógica.

##  Roadmap

### Concluído

- Engine
- Sorteio
- Validações
- Refatoração
- Sistema de mensagens "erros"
- Narrativa Protótipo
- visão do Produto

## Sprint 07  Reavaliar a experiência do usuário (UX) antes de iniciar a implemtação das animações.
###  Decisões tomadas

- Redefinição da Experiência do Usuário (UX),
- Manter a arquitetura atual da Engine (sem alterações).
- Definido que o algoritmo continuará processando todo o resultado nos bastidores.
- A experiência visual será separada da lógica do jogo.
- O usuário acompanhará visualmente o processo de eliminação dos elementos.
- A narrativa será utilizada apenas na tela final, e não durante todo o processo.

## Sprint 08 UX - Estrutura de palco HTML

- Criação da estrutura section principais
- Criação da função mostrar tela para escalabilidade
- Fluxo  de transição entre telas funcional

## Sprint 09 UX 01 - Direção de cena "transição de telas"

### Concluído
- Configuração do CSS para controlar o estado inicial das telas
- Crianção do palco para tela de animação 'universo destino'
- Implantação do setTimeout como temporizador apresentação das telas


### Testes finalizados

- Transição das telas
- setTimeout() funcionando
- Resultado final correto
- universoDestino encontrado pelo DOM
- Elementos criados dinamicamente
- Classes atribuídas corretamente
- Estado inicial das telas corrigido
- Fluxo completo funcionando

##  Sprint 10 - Refatoração da estrutura das telas

- Separação das telas utilizando section.
- Criação de um container exclusivo para o formulário (.containerFormulario).
- Refatoração do CSS para permitir que cada tela possua seu próprio comportamento visual.
- Correção do problema de largura da imagem de fundo na tela "Preparando o Destino".
- Criação do css temporario para tela Animação

  ## Sprint 11 UX 02 - Tela de Animação

  ### Objetivos:

 - Criar o layout completo do universo.
 - Definir o posicionamento dos elementos.
 - Preparar o cenário para o espetáculo das eliminações.
 - Aproximar a implementação do protótipo criado no Figma.

 ## sprint 12 - construindo a  experiência visual

  - ajuste de Layout da terceira tela
  - Extrutura/Fluxo das telas e dados visuais
  - Dados no palco de apresentação
  - Identidades visual da roda/ nucléo central "idade"
  - Distribuição circular do elenco
  - Adicionados interações de efeito visuais

 ## Sprint 13 UX Animação do jogo

   ### Objetivos:

  - Refatorar o algoritimo para gera historico de elinação
  - criar função de elinação progressiva
  - Conectar o Botão start ao evento de eliminação
  - Criar uma roleta de animação
  - criar um contador de rodadas
  - Efeito Visualde eliminação
  - Efeitos sonoros

   ### Testes feitos
  ✅ Histórico das oito eliminações.
  ✅ Efeitos visuais aplicados sequencialmente.
  ✅ Quatro sobreviventes preservados.
  ✅ Contador de rodadas sincronizado.
  ✅ Temporizador encerrando corretamente.
  ✅ roleta feita e sincronizada
  ✅ sons de efeitos

## Sprint 14 4 Tela revelação/resultado/restart

 ### objetivos

 - Fazer transição da 3° para 4° tela
 - Adicionar os sobreviventes na tela
 - Apresentar de texto narrativo como resultado
 - adiconar imagem de fundo com o tema
 - adicionar musica final
 - adicionar botão jogar novamente.
 - limpeza do campo formulário restauração da roda do destino
 - Testes de partidas consecutivas


 ## Sprint 15 Estética final estilo Syberpunk

  ### 1° Etapa |Tela Formulário

  - ##  Sprint — Identidade Visual Cyberpunk

  - Criação de imagens de fundo personalizadas.
  - Padronização da tipografia Orbitron e das cores neon.
  - Estrutura e posicionamento do formulário.
  - Fundo com estética futurista.
  - Campos com bordas neon ciano
  - Ícones de idade, pretendentes e cidades.
  - Botão com iluminação ciano e magenta.
  - Responsividade.
  - Testes funcionais e commit.



  ## Sprint 16 Tela de consulta nova estética visual

    - Implementa Arte cyberpunk
    - Resposividade
    - Teste funcionais

 ## Sprint 17 Tela apresentação  identidade final visual cyberpunk

  - Padronização da tipografia Orbitron e das cores neon.
  - ajuste do Titulo
  - ajuste do estatus econômicos
  - ajuste Pretendentes, cidades e filhos
  - ajuste do nucléo central
  - Visual da roleta
  - Reponsividades de telas
  - Nova identidade do background
  - Estilização dos botões, campos e componentes interativos.
  - Testes funcionais e regressão


## Sprint 18 Tela final "Resultado" identidade visual Syberpunk

### Identidade visual Concluida

- Troca do background e ajuste de layout.
- Padronização da tipografia Orbitron e das cores neon.
- Correção de desalinhamentos e rolagens vertical
- Ajuste  visual do botão de jogar novamente
- Revelação gradual do botão JOGAR NOVAMENTE após a narrativa final.
- aplicação de efeitos vizuais estilos neon.
- Preservação da lógica, das animações e das trilhas sonoras.
- Testes funcionais e responsividades.

### Resultado
- Uma interface moderna, responsiva, imersiva e visualmente consistente com a proposta do jogo.

### 19 Splash Screen — Concluída

- Criação da logo minimalista Cyberpunk.
- Animação personalizada desenvolvida no Canva.
- Reprodução automática do gif, transição para tela formulário
- Exibição exclusiva no carregamento inicial do jogo.
- Interface responsiva e sem interação obrigatória.
- Troca do Titulo h1 por uma imagem nome do jogo
- Teste funcionais e resposividades

## Desenvolvimento visual concluído

- Identidade visual
- Logo oficial
- Cinco telas
- Responsividade
- Experiência audiovisual
- Mecânica do jogo
- Documentação

---

## Sprint 20 — Code Review e qualidade de código

### Objetivo

Preparar a arquitetura do Destiny Life para a release 1.0.0, aprimorando a organização, a legibilidade, a estabilidade e a manutenibilidade do código.

### Atividades concluídas

- Revisão integral do HTML, CSS e JavaScript.
- Remoção de código morto e estruturas redundantes.
- Padronização da documentação interna.
- Refatoração das funções e dos eventos.
- Aprimoramento das validações do formulário.
- Revisão do algoritmo de eliminação circular.
- Organização das referências aos elementos do DOM.
- Gerenciamento dos recursos sonoros.
- Sincronização das animações e dos temporizadores.
- Refinamento da narrativa final.
- Aprimoramento da reinicialização das partidas.

### Resultados

| Arquivo | Intervenções concluídas |
|---|---:|
| index.html | 13/13 |
| style.css | 13/13 |
| data.js | 5/5 |
| game.js | 9/9 |
| app.js | 13/13 |
| **Total** | **53/53** |

- 6.200 simulações do motor lógico.
- 49.600 eliminações simuladas.
- Nenhuma falha nos critérios avaliados durante as simulações.
- Correção do BUG-001: comportamento visual das eliminações com nomes duplicados.
- Correção do BUG-002: ausência das validações dos pretendentes e das cidades no fluxo do formulário.
- Homologação funcional concluída.
- Versionamento realizado com Git e GitHub.

### Aprendizados

- Clean Code.
- Refatoração.
- Separação de responsabilidades.
- Testes de regressão.
- Gerenciamento de estado.
- Gerenciamento de recursos.
- Manutenibilidade de software.

---

## Sprint 21 — Otimização dos recursos audiovisuais

### Objetivo

Reduzir o tamanho dos assets do jogo, preservando sua identidade visual e sonora.

### Atividades concluídas

- Inventário dos recursos audiovisuais.
- Investigação de arquivos não utilizados.
- Conversão de cinco imagens PNG para WebP.
- Compressão das duas trilhas sonoras em MP3.
- Preservação do GIF de abertura e do favicon.
- Atualização das referências aos recursos.
- Homologação audiovisual.
- Versionamento das otimizações.

### Resultados

| Indicador | Resultado |
|---|---:|
| Tamanho original dos assets | 19,20 MiB |
| Tamanho otimizado | 5,22 MiB |
| Espaço economizado | 14,98 MiB |
| Redução aproximada | 78,02% |
| Redução das imagens convertidas | 92,23% |
| Testes audiovisuais aprovados | 12/12 |


### Atualização complementar — Pré-release

Após a substituição do recurso visual da tela de
preparação, foram registradas as seguintes métricas:

- Tamanho final dos assets: 4,32 MiB.
- Espaço economizado: 14,88 MiB.
- Redução aproximada: 77,50%.
- Homologação complementar: 8/8 critérios aprovados.

### Aprendizados

- Otimização de recursos para aplicações web.
- Compressão de imagens e áudios.
- Formato WebP.
- Relação entre desempenho e qualidade audiovisual.
- Mensuração de resultados.
- Testes de regressão após otimizações.

---

## Sprint 22 — Garantia de qualidade e preparação da release 1.0.0

### Objetivo

Avaliar a estabilidade, o desempenho e a compatibilidade do jogo antes da publicação da primeira versão oficial.

### Atividades concluídas

- Testes de carregamento sem cache.
- Inspeção das requisições HTTP.
- Análise da aba Network do DevTools.
- Simulação de conexão móvel 4G lenta.
- Testes de compatibilidade entre navegadores.
- Testes de responsividade.
- Revisão da documentação do projeto.

### Indicadores de desempenho

| Ambiente de teste | Tempo de carregamento |
|---|---:|
| Ambiente local sem limitação de rede | 2,19 s |
| Simulação de conexão 4G lenta | 5,82 s |

### Compatibilidade

- Google Chrome.
- Microsoft Edge.

### Resoluções testadas

- 360 × 640.
- 390 × 844.
- 768 × 1024.
- 1366 × 768.

### Resultados

- Testes de desempenho em 4G lento: 7/7 aprovados.
- Testes de responsividade: 9/9 aprovados.
- Nenhuma falha impeditiva relatada nos testes realizados até esta etapa.

### Ressalvas técnicas

- Firefox e Safari ainda não foram homologados.
- Os testes de desempenho foram realizados em ambiente local.
- A responsividade foi avaliada por meio da simulação de dispositivos no navegador.
- A homologação definitiva e o registro da versão 1.0.0 permanecem pendentes.

### Aprendizados

- Garantia de qualidade de software.
- Análise de desempenho web.
- Compatibilidade entre navegadores.
- Responsividade.
- Utilização do DevTools.
- Preparação de releases.
## Etapa final — Publicação e homologação em produção

### Objetivo

Disponibilizar publicamente a primeira versão do Destiny Life,
preservando a qualidade, a integridade e as condições de
licenciamento dos recursos utilizados.

### Entregas realizadas

- Preservação do repositório original e do histórico de desenvolvimento.
- Criação de uma distribuição pública independente.
- Exclusão das trilhas musicais do repositório público.
- Configuração do .gitignore.
- Auditoria técnica dos arquivos e do histórico Git.
- Criação do repositório público no GitHub.
- Primeiro commit e sincronização com o repositório remoto.
- Deploy da aplicação no GitHub Pages.
- Homologação em ambiente de produção.
- Testes em dispositivo móvel real — Samsung Galaxy A55.
- Atualização da documentação técnica.

### Resultados

- Deploy concluído com sucesso.
- 10/10 critérios de homologação mobile aprovados.
- Nenhuma falha funcional identificada nos testes finais.
- Aplicação disponível publicamente.

### Aprendizados

- Gerenciamento de repositórios independentes.
- Licenciamento de recursos de terceiros.
- Distribuição de software.
- Deploy de aplicações web estáticas.
- Homologação em ambiente de produção.
- Diagnóstico de interferências externas no navegador.

### Endereço oficial

https://darcsonsouzza-boop.github.io/destiny-life/
---
 **DESTINY LIFE**

   *Creating Your Destiny.*

  Desenvolvido com criatividade, dedicação e paixão pela tecnologia.
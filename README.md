
#  Destiny Life

*Creating Your Destiny*
## 🎮 Jogue agora

Destiny Life está disponível gratuitamente na web.

[**Jogar Destiny Life**](https://darcsonsouzza-boop.github.io/destiny-life/)

Não requer instalação.
![Destiny Life — Roda do Destino](docs/screenshots/04-roda-do-destino.webp)


**Versão 1.0.0 | Web Game | Single Player**

Uma experiência interativa de simulação de destinos, inspirada em uma brincadeira de infância e reinventada através de uma atmosfera audiovisual Cyberpunk.

---

##  Sobre o jogo

Destiny Life é um jogo casual que simula possíveis cenários da vida a partir das escolhas realizadas pelo jogador.

Por meio de um algoritmo de eliminação circular, o jogo revela quatro elementos que representarão seu destino fictício: amor, cidade, filhos e condição socioeconômica.

O projeto combina lógica de programação, narrativa, animações, efeitos sonoros e uma identidade visual futurista para proporcionar uma experiência divertida e imersiva.

Desenvolvido como projeto autoral de portfólio, Destiny Life também representa a aplicação prática de conceitos de desenvolvimento Front-end e Engenharia de Software.

---

##  Funcionalidades

- Interface responsiva com identidade visual Cyberpunk.
- Tela de abertura com logotipo animado.
- Formulário interativo com validação de dados.
- Motor lógico de eliminação circular.
- Roda do Destino com animações sincronizadas.
- Contador de idade e rodadas.
- Efeitos visuais e sonoros de eliminação.
- Trilhas sonoras ambientadas.
- Narrativa final personalizada.
- Efeito de digitação progressiva.
- Reinicialização completa da partida.
- Recursos audiovisuais otimizados.

---

##  Como jogar

1. Informe uma idade entre 18 e 79 anos.
2. Escolha três pretendentes.
3. Informe três cidades.
4. Clique em DESCOBRIR DESTINO.
5. Aguarde a preparação da Roda do Destino.
6. Pressione START e acompanhe as eliminações.
7. Descubra o resultado através da narrativa final.
8. Jogue novamente para explorar outras possibilidades.

O jogo possui finalidade exclusivamente recreativa.

---

##  Mecânica do jogo

A Roda do Destino é composta inicialmente por 12 elementos, distribuídos em quatro categorias:

| Categoria | Quantidade |
|---|---:|
| Pretendentes | 3 |
| Cidades | 3 |
| Quantidade de filhos | 3 |
| Status socioeconômico | 3 |
| **Total** | **12** |

A idade informada pelo jogador determina a contagem do algoritmo de eliminação circular.

Durante a execução:

- Os elementos eliminados são ignorados nas próximas contagens.
- A contagem continua circularmente após cada eliminação.
- O último sobrevivente de cada categoria é protegido.
- O algoritmo realiza oito eliminações.
- A partida termina quando resta exatamente um elemento de cada categoria.

Os quatro sobreviventes são utilizados na construção da narrativa final.

A lógica do jogo é processada independentemente da apresentação audiovisual, permitindo maior organização e manutenção do código.

---

##  Experiência visual

Destiny Life possui cinco telas integradas:

| Tela | Responsabilidade |
|---|---|
| Splash Screen | Apresentação da identidade do jogo |
| Formulário | Entrada e validação dos dados |
| Preparação | Introdução à experiência do destino |
| Roda do Destino | Animação das eliminações |
| Revelação | Apresentação narrativa do resultado |

A identidade visual utiliza tipografia Orbitron, iluminação neon, tonalidades ciano, magenta e violeta, além de elementos gráficos inspirados na estética Cyberpunk.


### Galeria de imagens

Conheça as cinco etapas da experiência do jogador
no Destiny Life.

#### 01 — Splash Screen

![Tela de abertura](docs/screenshots/01-splash-screen.webp)

#### 02 — Formulário

![Formulário de entrada de dados](docs/screenshots/02-formulario.webp)

#### 03 — Preparação

![Preparando destino](docs/screenshots/03-preparacao.webp)

#### 04 — Roda do Destino

![Motor de eliminação circular](docs/screenshots/04-roda-do-destino.webp)

#### 05 — Resultado final

![Narrativa personalizada](docs/screenshots/05-resultado-final.webp)

> As capturas representam a experiência real do jogo.
> As imagens foram otimizadas para WebP, preservando
> a resolução de 1920 × 912 pixels, com redução
> aproximada de 95,41% no tamanho total da galeria.

---

##  Tecnologias utilizadas

| Tecnologia | Aplicação |
|---|---|
| HTML5 | Estrutura da interface |
| CSS3 | Estilização, responsividade e animações |
| JavaScript ES6+ | Motor lógico e interatividade |
| DOM API | Manipulação dinâmica da interface |
| Web Audio API | Efeitos sonoros |
| Lucide Icons | Iconografia |
| Git | Controle de versionamento |
| GitHub | Gerenciamento do repositório |

### Ferramentas de desenvolvimento

- Visual Studio Code
- Live Server
- Chrome DevTools
- Figma
- Canva
- Squoosh
- Audacity

---

##  Arquitetura do projeto

O projeto utiliza uma arquitetura modular, separando os dados, as regras de negócio e o controle da interface.

| Arquivo | Responsabilidade |
|---|---|
| index.html | Estrutura das telas |
| style.css | Identidade visual e responsividade |
| data.js | Configuração e geração dos dados |
| game.js | Motor lógico e regras do jogo |
| app.js | Eventos, interface, áudio e animações |

### Estrutura de diretórios

```
DestinyLife-Public/
├── assets/
│   ├── audio/
|   |    └── README.md
|   └── img/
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

##  Como executar localmente

### Pré-requisitos

- Navegador web moderno.
- Visual Studio Code com a extensão Live Server, ou outro servidor HTTP local.

### Trilhas sonoras opcionais

Por padrão, a distribuição pública do Destiny Life
funciona sem as trilhas sonoras externas.

As funcionalidades do jogo, as animações, a narrativa
e os efeitos sonoros gerados pela Web Audio API
permanecem disponíveis.

Para habilitar a experiência sonora completa,
consulte o guia de instalação:

[Instalação das trilhas sonoras](assets/audio/README.md)

### Execução

1. Baixe ou clone o repositório.
2. Abra a pasta do projeto no Visual Studio Code.
3. Localize o arquivo `index.html`.
4. Clique com o botão direito sobre o arquivo.
5. Selecione a opção Open with Live Server.

Não é necessária a instalação de dependências via npm ou Yarn.

Uma conexão com a internet é necessária para o
carregamento dos recursos externos, como a fonte
Orbitron e a biblioteca de ícones Lucide.

---

##  Qualidade de software

Durante a preparação da versão 1.0.0, o projeto passou por um processo de revisão de código, refatoração, otimização e testes de regressão.

### Code Review

| Arquivo | Intervenções concluídas |
|---|---:|
| HTML | 13/13 |
| CSS | 13/13 |
| data.js | 5/5 |
| game.js | 9/9 |
| app.js | 13/13 |
| **Total** | **53/53** |

### Validação do motor lógico

- 6.200 partidas simuladas.
- 49.600 eliminações simuladas.
- Nenhuma falha nos critérios avaliados.
- Validação das categorias sobreviventes.
- Testes de limites de idade.
- Testes de regressão.

---

##  Desempenho e otimização

Os recursos audiovisuais foram otimizados para reduzir o tamanho da aplicação e melhorar a experiência em conexões limitadas.

| Indicador | Resultado |
|---|---:|
| Tamanho original dos assets | 19,20 MiB |
| Tamanho otimizado | 4,32 MiB |
| Espaço economizado | 14,88 MiB |
| Redução aproximada | 77,50% |
| Redução das imagens convertidas | 92,23% |

### Carregamento

| Ambiente de teste | Tempo |
|---|---:|
| Local, sem limitação de rede | 2,19 s |
| Simulação de conexão 4G lenta | 5,82 s |

Os resultados foram obtidos em ambiente local através do DevTools e podem variar conforme a conexão, o dispositivo e o ambiente de hospedagem.

---

##  Compatibilidade e responsividade

### Navegadores testados

- Google Chrome.
- Microsoft Edge.

### Resoluções homologadas

- 360 × 640 — Mobile compacto.
- 390 × 844 — Mobile padrão.
- 768 × 1024 — Tablet.
- 1366 × 768 — Desktop.

A responsividade foi avaliada por meio da simulação de dispositivos no navegador.

### Homologação em dispositivo real

- Samsung Galaxy A55.
- Ambiente de produção — GitHub Pages.
- Duas partidas consecutivas aprovadas.
- 10/10 critérios de homologação mobile aprovados.
- Nenhuma falha funcional identificada.

Firefox e Safari ainda não foram homologados.

---


##  Documentação do Projeto

- [Histórico de desenvolvimento — SPRINTS.md](docs/SPRINTS.md)
- [Relatório de testes e qualidade — TESTES.md](docs/TESTES.md)
- [Histórico de versões — CHANGELOG.md](CHANGELOG.md)
- [Créditos e licenciamento — CREDITOS.md](docs/CREDITOS.md)
- [Licença MIT — LICENSE](LICENSE)
- [Aviso de propriedade intelectual — NOTICE.md](NOTICE.md)


---

##  Competências desenvolvidas

- Lógica de programação.
- Algoritmos de eliminação circular.
- Manipulação de arrays e objetos.
- Manipulação do DOM.
- Programação orientada a eventos.
- Programação assíncrona.
- Gerenciamento de estados.
- Separação de responsabilidades.
- Clean Code e refatoração.
- UI/UX Design.
- Design responsivo.
- Otimização de recursos.
- Testes funcionais e de regressão.
- Engenharia de Software.
- Controle de versionamento.

---

##  Roadmap

### Versão 1.0.0

- [x] Motor lógico.
- [x] Sistema de validações.
- [x] Interface responsiva.
- [x] Identidade visual Cyberpunk.
- [x] Animações e efeitos sonoros.
- [x] Narrativa personalizada.
- [x] Code Review.
- [x] Otimização audiovisual.
- [X] Homologação definitiva.
- [X] Regularização do licenciamento e auditoria do histórico Git.
- [ ] Publicação da release oficial.


### Perspectivas futuras

- Avaliação de uma versão mobile para Android.
- Ampliação dos testes de compatibilidade.
- Evolução da experiência do jogador.

---

##  Desenvolvedor

**Darckson Feller**

Projeto autoral desenvolvido com foco em aprendizado contínuo, criatividade, qualidade de código e aplicação prática de conceitos de Engenharia de Software.

---

##  Créditos e licenciamento

### Código-fonte

O código-fonte autoral do Destiny Life é disponibilizado sob a licença MIT, permitindo seu estudo, utilização, modificação e redistribuição conforme os termos da licença.

### Identidade e propriedade intelectual

O nome **Destiny Life**, o logotipo, a identidade visual, as artes e os textos narrativos não estão abrangidos pela licença MIT.

Os direitos sobre esses elementos, na medida em que pertençam ao autor e sejam legalmente protegidos, permanecem reservados.

A licença do código-fonte não concede autorização para utilizar a identidade do Destiny Life na divulgação de outros produtos ou apresentar projetos derivados como versões oficiais.

Os recursos de terceiros permanecem sujeitos às suas respectivas licenças.

- [Licença MIT — LICENSE](LICENSE)
- [Créditos e licenciamento — CREDITOS.md](docs/CREDITOS.md)

Copyright © 2026 Darckson Feller.

- [Aviso de propriedade intelectual](NOTICE.md)
---
**DESTINY LIFE**

*Creating Your Destiny.*

Desenvolvido com criatividade, dedicação e paixão pela tecnologia.
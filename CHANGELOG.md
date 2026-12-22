# Changelog — Destiny Life

Todas as alterações relevantes do projeto Destiny Life serão documentadas neste arquivo.

O projeto adota o versionamento semântico (Semantic Versioning) e uma estrutura de documentação inspirada no padrão Keep a Changelog.

---

## [1.0.0] — 2026-12-21

Primeira versão oficial do Destiny Life, consolidando o desenvolvimento do motor lógico, a experiência audiovisual, a identidade visual Cyberpunk e os processos de garantia de qualidade.

### Adicionado

- Motor lógico baseado em um algoritmo de eliminação circular.
- Roda do Destino com 12 elementos distribuídos em quatro categorias.
- Sistema de proteção do último sobrevivente de cada categoria.
- Formulário interativo com validação de dados.
- Sistema de mensagens de erro integrado à interface.
- Cinco telas integradas à experiência do jogador.
- Identidade visual Cyberpunk.
- Logotipo oficial e Splash Screen animada.
- Contador de idade e contador de rodadas.
- Animações progressivas de eliminação.
- Efeitos sonoros utilizando Web Audio API.
- Trilhas sonoras de suspense e revelação.
- Narrativa final personalizada com efeito de digitação.
- Sistema de reinicialização das partidas.
- Interface responsiva para dispositivos móveis e desktops.
- Documentação técnica e histórico de desenvolvimento.

### Alterado

- Refatoração dos arquivos HTML, CSS e JavaScript.
- Aprimoramento do algoritmo de eliminação circular.
- Simplificação das funções de validação.
- Centralização das referências aos elementos do DOM.
- Organização do gerenciamento de eventos.
- Aprimoramento da montagem dinâmica da Roda do Destino.
- Sincronização dos temporizadores e das animações.
- Aprimoramento do gerenciamento dos recursos sonoros.
- Refinamento da narrativa final.
- Conversão de cinco imagens PNG para WebP.
- Compressão das trilhas sonoras.
- Reconstrução da documentação oficial do projeto.

### Corrigido

- Inconsistências visuais nas eliminações de nomes duplicados (BUG-001).
- Ausência de validações no fluxo do formulário durante a refatoração (BUG-002).
- Validação dos limites de idade.
- Aceitação indevida de valores numéricos nos nomes.
- Inconsistências de concordância entre singular e plural na narrativa.
- Desalinhamentos e problemas de responsividade.
- Estados visuais residuais entre partidas consecutivas.

### Removido

- Funções não utilizadas.
- Declarações redundantes.
- Estilos CSS duplicados.
- Estruturas obsoletas.
- Recursos originais substituídos por versões otimizadas.
- Recurso visual Pôr do Sol Neon, substituído
  preventivamente devido à ausência de confirmação
  de autorização para utilização.

### Qualidade e desempenho

- 53 intervenções de Code Review concluídas.
- 6.200 partidas simuladas para validação do motor lógico.
- 49.600 eliminações simuladas.
- Nenhuma falha nos critérios avaliados durante as simulações.
- Redução aproximada de 77,50% no tamanho dos assets.
- Tamanho final dos assets: 4,32 MiB.
- Homologação audiovisual concluída.
- Testes de desempenho em conexão 4G lenta aprovados.
- Testes de responsividade aprovados.
- Compatibilidade avaliada nos navegadores Google Chrome e Microsoft Edge.

### Publicação e distribuição

- Criação de um repositório público independente.
- Código-fonte autoral disponibilizado sob a licença MIT.
- Preservação do histórico original de desenvolvimento.
- Exclusão dos arquivos musicais da distribuição pública.
- Configuração do deploy no GitHub Pages.
- Homologação em ambiente de produção.
- Homologação em dispositivo móvel real — Samsung Galaxy A55.
- 10/10 critérios de homologação mobile aprovados.
- Disponibilização pública da aplicação.

### Acesso oficial

- [Jogar Destiny Life](https://darcsonsouzza-boop.github.io/destiny-life/)
- [Repositório GitHub](https://github.com/darcsonsouzza-boop/destiny-life)

### Limitações conhecidas

- Firefox e Safari ainda não foram homologados.
- A versão pública não inclui os arquivos de trilhas musicais
  devido às condições de distribuição dos recursos de terceiros.
- As medições de desempenho anteriores foram realizadas
  em ambiente local.
- A responsividade foi avaliada por simulação de diferentes
  dispositivos e em um Samsung Galaxy A55 físico.
---

## Política de versionamento

O Destiny Life utiliza a estrutura MAJOR.MINOR.PATCH:

| Identificador | Finalidade |
|---|---|
| MAJOR | Alterações significativas ou incompatíveis |
| MINOR | Novas funcionalidades compatíveis |
| PATCH | Correções e ajustes compatíveis |

### Exemplos

- 1.0.1 — Correções de defeitos.
- 1.1.0 — Inclusão de novas funcionalidades compatíveis.
- 2.0.0 — Evolução significativa com alterações incompatíveis.

---

**Destiny Life — Creating Your Destiny**

Desenvolvimento, qualidade e evolução contínua.
# Destiny Life — Trilhas sonoras opcionais

As trilhas sonoras externas do Destiny Life não são
distribuídas neste repositório, seguindo as orientações
recebidas da equipe Pixabay.

O jogo funciona normalmente sem esses arquivos,
preservando suas funcionalidades, animações, narrativa
e efeitos sonoros gerados pela Web Audio API.

## 1. Recursos sonoros

### Cinematic Piano

- Autor: The_Mountain
- Plataforma: Pixabay
- ID: 153649
- Utilização: trilha de suspense.
- Licença: Pixabay Content License.

Fonte oficial:
https://pixabay.com/music/solo-piano-cinematic-piano-153649/

### Neon Synthwave Drive

- Autor: Alex Morgan
- Plataforma: Pixabay
- ID: 537447
- Utilização: trilha de revelação.
- Licença: Pixabay Content License.

Fonte oficial:
https://pixabay.com/pt/music/synthwave-neon-synthwave-drive-537447/

## 2. Instalação opcional

1. Obtenha os arquivos diretamente nas páginas
   oficiais dos recursos.
2. Consulte as condições de licenciamento aplicáveis.
3. Renomeie os arquivos conforme indicado abaixo.
4. Armazene-os neste diretório.

| Recurso | Nome do arquivo |
|---|---|
| Cinematic Piano | cinematic-piano.mp3 |
| Neon Synthwave Drive | alex-morgan-neon-synthwave-drive.mp3 |

## 3. Ativação das trilhas

Abra o arquivo `js/app.js` e localize a constante:

```javascript
const TRILHAS_ATIVAS = false;
```

Altere seu valor para:

```javascript
const TRILHAS_ATIVAS = true;
```

Salve o arquivo e recarregue a aplicação.

## 4. Licenciamento

As trilhas sonoras permanecem sujeitas à
Pixabay Content License e não estão abrangidas
pela licença MIT do Destiny Life.

Os arquivos MP3 não devem ser adicionados a este
repositório público.

A configuração do `.gitignore` auxilia na prevenção
de inclusões acidentais desses recursos.

### Referências

- [Resumo da licença Pixabay](https://pixabay.com/service/license-summary/)
- [Termos de serviço](https://pixabay.com/service/terms/)
- [Créditos do projeto](../../docs/CREDITOS.md)

---

**Destiny Life — Creating Your Destiny**
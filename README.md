# App pronto — Navegador + Node/Express

Este pacote entrega um **front** pronto (HTML/CSS/JS) e um **backend** Node/Express que salva as respostas em `respostas.json`.

## Como usar (sem dor de cabeça)
1) **Baixe e descompacte** este zip.
2) Entre na pasta pelo terminal e rode:
   ```bash
   npm install
   npm start
   ```
3) Abra no navegador: **http://localhost:3000**  
   • Formulário pronto.  
   • Painel simples: **http://localhost:3000/admin**  
   • API JSON: **GET http://localhost:3000/api/respostas**

> Observação: o arquivo com as respostas fica em `respostas.json` na raiz do projeto.  
> Quer trocar o caminho? Use variável de ambiente `DATA_FILE=/caminho/arquivo.json npm start`.

## Estrutura
```
credito_app_node/
  public/
    index.html
    style.css
    app.js
  respostas.json        (criado automaticamente no primeiro envio)
  server.js
  package.json
  README.md
```

## Produção (opcional)
- Você pode subir em qualquer servidor/VM com Node 18+.  
- Para Docker, crie um `Dockerfile` simples e exponha a porta 3000.  
- Para plataformas PaaS (Render, Fly.io, Railway), basta usar `npm start` como comando.

## Próximos passos (se quiser evoluir)
- Adicionar autenticação no `/admin`.
- Exportar CSV/Excel.
- Validar campos e adicionar máscaras (CNPJ, valores).
- Salvar em banco (SQLite/Postgres) em vez de JSON.


---

## Deploy rápido

### Docker (local/servidor)
```bash
docker build -t credito-app .
docker run -p 3000:3000 --name credito credito-app
# (opcional) persistir respostas:
# docker run -p 3000:3000 -v $(pwd)/data:/data -e DATA_FILE=/data/respostas.json credito-app
```

### Render.com (grátis)
1. Faça login no Render e crie um **New Web Service** a partir deste repositório/pasta.
2. Se usar *Blueprint*, suba o arquivo `render.yaml`.
3. Build Command: `npm install` — Start Command: `npm start`.
4. Espere publicar e use a URL pública gerada.

### Railway.app
1. Crie um novo projeto e importe a pasta (ou conecte ao Git).
2. O Railway detecta Node e usa `npm start` automaticamente (ou `railway.json`).
3. Abra a URL pública fornecida.

### Heroku
1. `heroku create`
2. `git push heroku main` (ou `heroku git:remote -a seu-app`)
3. O `Procfile` já indica `web: npm start`.

> Dica: para manter dados entre *deploys*, prefira um volume/pasta montada e a var `DATA_FILE` apontando para esse local.

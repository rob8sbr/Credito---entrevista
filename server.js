const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;
const DATA_FILE = process.env.DATA_FILE || path.join(__dirname, 'respostas.json');

app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

function loadData(){
  try{
    if(fs.existsSync(DATA_FILE)){
      const raw = fs.readFileSync(DATA_FILE, 'utf-8');
      return JSON.parse(raw || '[]');
    }
  }catch(e){ console.error('Erro ao ler arquivo:', e); }
  return [];
}

function saveData(arr){
  try{
    fs.writeFileSync(DATA_FILE, JSON.stringify(arr, null, 2), 'utf-8');
  }catch(e){
    console.error('Erro ao salvar arquivo:', e);
  }
}

// API para receber respostas
app.post('/api/respostas', (req, res) => {
  const respostas = loadData();
  const payload = { id: respostas.length + 1, criado_em: new Date().toISOString(), ...req.body };
  respostas.push(payload);
  saveData(respostas);
  res.status(200).json({ ok: true, id: payload.id });
});

// API para listar respostas (JSON)
app.get('/api/respostas', (req, res) => {
  res.json(loadData());
});

// Admin simples (tabela HTML)
app.get('/admin', (req, res) => {
  const dados = loadData();
  const cols = dados.length ? Object.keys(dados[0]) : [];
  const head = cols.map(c => `<th>${c}</th>`).join('');
  const rows = dados.map(r => `<tr>${cols.map(c => `<td>${(r[c] ?? '')}</td>`).join('')}</tr>`).join('');
  res.send(`
    <!doctype html>
    <meta charset="utf-8">
    <title>Respostas</title>
    <style>
      body{font-family:system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif;max-width:95vw;margin:2rem auto;padding:1rem;}
      table{border-collapse:collapse;width:100%;font-size:14px;}
      th,td{border:1px solid #ddd;padding:6px;vertical-align:top;}
      th{background:#f7f7f7;position:sticky;top:0;}
      .actions{margin:1rem 0;}
      a.btn{display:inline-block;margin-right:0.5rem;padding:0.4rem 0.8rem;border:1px solid #999;border-radius:6px;text-decoration:none;color:#222;}
      code{background:#f3f3f3;padding:2px 6px;border-radius:6px;}
    </style>
    <h1>Últimas respostas</h1>
    <div class="actions">
      <a class="btn" href="/">Abrir formulário</a>
      <a class="btn" href="/api/respostas" target="_blank">Ver JSON</a>
      <span>Arquivo: <code>${DATA_FILE}</code></span>
    </div>
    <table>
      <thead><tr>${head}</tr></thead>
      <tbody>${rows}</tbody>
    </table>
    <p>Total: ${dados.length}</p>
  `);
});

app.listen(PORT, () => {
  console.log(`Servidor rodando: http://localhost:${PORT}`);
});

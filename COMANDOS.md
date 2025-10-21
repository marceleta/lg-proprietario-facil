# 🛠️ Comandos Úteis - Locador Fácil

## 📦 Instalação e Setup

```bash
# Instalar dependências
npm install

# Copiar arquivo de exemplo para configuração
cp .env.example .env.local

# Editar variáveis de ambiente
nano .env.local  # ou code .env.local
```

## 🚀 Desenvolvimento

```bash
# Iniciar servidor de desenvolvimento (hot reload)
npm run dev

# Abrir automaticamente no navegador
npm run dev -- --open

# Especificar porta customizada
npm run dev -- --port 3000
```

## 🔨 Build

```bash
# Build para produção
npm run build

# Preview do build (testar antes de deploy)
npm run preview

# Build com análise de bundle
npm run build -- --report
```

## 🧹 Limpeza

```bash
# Limpar cache e node_modules
rm -rf node_modules package-lock.json dist

# Reinstalar tudo
npm install
```

## 🐳 Docker

```bash
# Build da imagem Docker
docker build -t locador-facil .

# Rodar container localmente
docker run -p 8080:8080 locador-facil

# Acessar
http://localhost:8080

# Parar container
docker ps  # ver ID
docker stop <CONTAINER_ID>
```

## ☁️ Google Cloud Run

```bash
# Login no GCP
gcloud auth login

# Configurar projeto
gcloud config set project SEU-PROJECT-ID

# Deploy rápido
gcloud run deploy locador-facil \
  --source . \
  --platform managed \
  --region southamerica-east1 \
  --allow-unauthenticated

# Ver logs em tempo real
gcloud run services logs tail locador-facil --region southamerica-east1

# Ver últimos 100 logs
gcloud run services logs read locador-facil --region southamerica-east1 --limit 100

# Obter URL do serviço
gcloud run services describe locador-facil --region southamerica-east1 --format 'value(status.url)'

# Deletar serviço
gcloud run services delete locador-facil --region southamerica-east1
```

## 🔥 Firebase

```bash
# Instalar Firebase CLI (global)
npm install -g firebase-tools

# Login no Firebase
firebase login

# Inicializar projeto (se necessário)
firebase init firestore

# Ver dados no Firestore (via console)
# https://console.firebase.google.com/

# Backup do Firestore (export)
gcloud firestore export gs://seu-bucket/backup

# Restore do Firestore (import)
gcloud firestore import gs://seu-bucket/backup
```

## 🧪 Teste e Qualidade

```bash
# Rodar linter
npm run lint

# Ver preview da build
npm run preview -- --host 0.0.0.0

# Testar performance (Lighthouse)
# 1. npm run build
# 2. npm run preview
# 3. Abrir DevTools > Lighthouse
```

## 📊 Análise

```bash
# Ver tamanho dos arquivos gerados
npm run build
ls -lh dist/assets/

# Analisar bundle (instalar primeiro)
npm install -D rollup-plugin-visualizer
npm run build
```

## 🔧 Manutenção

```bash
# Atualizar dependências (verificar)
npm outdated

# Atualizar dependências menores
npm update

# Atualizar dependências maiores (cuidado!)
npx npm-check-updates -u
npm install

# Verificar vulnerabilidades
npm audit

# Corrigir vulnerabilidades automáticas
npm audit fix
```

## 🌐 Domínio Personalizado (Cloud Run)

```bash
# Mapear domínio
gcloud run domain-mappings create \
  --service locador-facil \
  --domain seudominio.com.br \
  --region southamerica-east1

# Listar domínios mapeados
gcloud run domain-mappings list --region southamerica-east1

# Deletar mapeamento
gcloud run domain-mappings delete seudominio.com.br --region southamerica-east1
```

## 📱 Mobile/Responsivo

```bash
# Testar responsividade local
npm run dev

# Abrir DevTools (F12)
# Clicar no ícone de dispositivo móvel
# Ou pressionar Ctrl+Shift+M

# Testar em dispositivo real
# 1. Descobrir IP local: ip addr show (Linux) ou ipconfig (Windows)
# 2. npm run dev -- --host 0.0.0.0
# 3. Acessar do celular: http://SEU-IP:5173
```

## 🚨 Troubleshooting Rápido

```bash
# Erro: "Port already in use"
lsof -ti:5173 | xargs kill -9  # Linux/Mac
# Ou mude a porta: npm run dev -- --port 3000

# Erro: Firebase não conecta
# 1. Verifique .env.local
cat .env.local
# 2. Reinicie o servidor
npm run dev

# Erro: Build falha
# 1. Limpe tudo
rm -rf node_modules dist package-lock.json
# 2. Reinstale
npm install
# 3. Build novamente
npm run build

# Erro: Cloud Run não responde
# 1. Veja os logs
gcloud run services logs read locador-facil --region southamerica-east1 --limit 50
# 2. Verifique a saúde
curl https://sua-url.run.app/health
```

## 💡 Script Helper

```bash
# Usar o script de deploy interativo
bash deploy.sh

# Opções:
# 1 - Deploy no Cloud Run
# 2 - Build local
# 3 - Ver logs
# 4 - Ver detalhes
# 5 - Deletar serviço
```

## 📚 Documentação

- **Projeto**: Leia o README.md
- **Deploy**: Leia o DEPLOY.md
- **Instruções**: Leia o INSTRUCOES.md
- **Vite**: https://vitejs.dev/
- **React**: https://react.dev/
- **MUI**: https://mui.com/
- **Firebase**: https://firebase.google.com/docs
- **Cloud Run**: https://cloud.google.com/run/docs

---

**Dica Pro**: Adicione estes comandos como scripts no package.json ou crie aliases no seu `.bashrc`/`.zshrc`!

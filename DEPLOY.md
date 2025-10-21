# 🚀 Deploy no Google Cloud Run - Locador Fácil

Este guia mostra como fazer o deploy da landing page no Google Cloud Run.

## 📋 Pré-requisitos

1. **Conta no Google Cloud Platform (GCP)**
   - Acesse: https://console.cloud.google.com
   - Crie um projeto ou selecione um existente
   - Ative o billing (cobrança) no projeto

2. **Firebase configurado**
   - Acesse: https://console.firebase.google.com
   - Crie um projeto ou use o mesmo do GCP
   - Configure o Firestore Database
   - Copie as credenciais para o arquivo `.env.local`

3. **Google Cloud SDK instalado**
   ```bash
   # Instalar gcloud CLI (se não tiver)
   # Instruções: https://cloud.google.com/sdk/docs/install
   
   # Verificar instalação
   gcloud --version
   ```

## 🔧 Configuração Inicial

### 1. Configurar Firebase

Crie o arquivo `.env.local` na raiz do projeto:

```bash
cp .env.example .env.local
```

Edite `.env.local` com suas credenciais do Firebase:

```env
VITE_FIREBASE_API_KEY=AIzaSy...
VITE_FIREBASE_AUTH_DOMAIN=seu-projeto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=seu-projeto
VITE_FIREBASE_STORAGE_BUCKET=seu-projeto.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
```

### 2. Instalar Dependências

```bash
npm install
```

### 3. Testar Localmente

```bash
npm run dev
```

Acesse: http://localhost:5173

## 🐳 Deploy no Cloud Run

### Método 1: Deploy Direto (Recomendado para Começar)

```bash
# 1. Fazer login no Google Cloud
gcloud auth login

# 2. Configurar o projeto
gcloud config set project SEU-PROJECT-ID

# 3. Ativar APIs necessárias
gcloud services enable cloudbuild.googleapis.com run.googleapis.com

# 4. Deploy direto do código fonte
gcloud run deploy locador-facil \
  --source . \
  --platform managed \
  --region southamerica-east1 \
  --allow-unauthenticated \
  --memory 512Mi \
  --cpu 1 \
  --max-instances 10 \
  --port 8080
```

### Método 2: Build e Deploy Manual (Mais Controle)

```bash
# 1. Definir variáveis
export PROJECT_ID=seu-projeto-id
export REGION=southamerica-east1
export SERVICE_NAME=locador-facil

# 2. Configurar projeto
gcloud config set project $PROJECT_ID

# 3. Build da imagem Docker
gcloud builds submit --tag gcr.io/$PROJECT_ID/$SERVICE_NAME

# 4. Deploy no Cloud Run
gcloud run deploy $SERVICE_NAME \
  --image gcr.io/$PROJECT_ID/$SERVICE_NAME \
  --platform managed \
  --region $REGION \
  --allow-unauthenticated \
  --memory 512Mi \
  --cpu 1 \
  --max-instances 10 \
  --port 8080
```

### Método 3: Com Variáveis de Ambiente (Produção)

```bash
gcloud run deploy locador-facil \
  --source . \
  --platform managed \
  --region southamerica-east1 \
  --allow-unauthenticated \
  --set-env-vars VITE_FIREBASE_API_KEY=sua-chave,VITE_FIREBASE_PROJECT_ID=seu-projeto
```

## 🌐 Após o Deploy

Após o deploy, você receberá uma URL como:
```
https://locador-facil-xxxxx-uc.a.run.app
```

### Configurar Domínio Personalizado

```bash
# 1. Verificar domínio no Google
gcloud domains verify seu-dominio.com.br

# 2. Mapear domínio
gcloud run domain-mappings create \
  --service locador-facil \
  --domain seu-dominio.com.br \
  --region southamerica-east1
```

## 📊 Monitoramento

### Ver Logs
```bash
gcloud run services logs read locador-facil --region southamerica-east1
```

### Ver Métricas
Acesse: https://console.cloud.google.com/run

### Ver Leads no Firebase
Acesse: https://console.firebase.google.com
- Vá em Firestore Database
- Coleção: `leads`

## 💰 Estimativa de Custos

O Cloud Run cobra por uso:
- **Primeiro 2 milhões de requests/mês**: GRÁTIS
- **180.000 vCPU-segundos/mês**: GRÁTIS
- **360.000 GiB-segundos/mês**: GRÁTIS

Para uma landing page com tráfego baixo/médio (até 10.000 visitas/mês):
- **Custo estimado**: R$ 0 a R$ 20/mês

## 🔄 Atualizar a Aplicação

```bash
# Fazer alterações no código e depois:
gcloud run deploy locador-facil \
  --source . \
  --region southamerica-east1
```

## 🛠️ Configurações Avançadas

### Auto-scaling
```bash
gcloud run services update locador-facil \
  --min-instances 0 \
  --max-instances 10 \
  --region southamerica-east1
```

### Aumentar Memória (se necessário)
```bash
gcloud run services update locador-facil \
  --memory 1Gi \
  --region southamerica-east1
```

## 🐛 Troubleshooting

### Erro: "Permission denied"
```bash
gcloud auth login
gcloud config set project SEU-PROJECT-ID
```

### Erro: "Service not found"
Verifique se o deploy foi concluído com sucesso.

### Aplicação não carrega
1. Verifique os logs: `gcloud run services logs read locador-facil`
2. Verifique se o Firebase está configurado corretamente
3. Teste localmente primeiro: `npm run dev`

## 📱 Testar Performance

Após o deploy, teste a performance:
- **PageSpeed Insights**: https://pagespeed.web.dev/
- **Lighthouse**: DevTools > Lighthouse
- **GTmetrix**: https://gtmetrix.com/

## 🎯 Próximos Passos

1. ✅ Configure o Google Analytics (GA4)
2. ✅ Configure o Facebook Pixel para remarketing
3. ✅ Configure um domínio personalizado
4. ✅ Configure SSL (automático no Cloud Run)
5. ✅ Configure backup automático do Firestore

## 📞 Suporte

Dúvidas sobre o deploy? Consulte a documentação oficial:
- Cloud Run: https://cloud.google.com/run/docs
- Firebase: https://firebase.google.com/docs

---

**Desenvolvido com ❤️ usando React, Vite, MUI e Firebase**

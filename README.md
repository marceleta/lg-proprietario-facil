# 🏠 Locador Fácil - Landing Page

Landing page de validação "Fake Door" para o produto **Locador Fácil** - uma plataforma SaaS para proprietários gerenciarem aluguéis sem imobiliária.

## 🎯 Objetivo

Esta landing page implementa a estratégia **Fake Door** para validar a demanda do produto antes do desenvolvimento completo. Ela:

- ✅ Apresenta a proposta de valor de forma clara e persuasiva
- ✅ Captura leads (nome + WhatsApp) interessados em testar
- ✅ Oferece 3 meses grátis como incentivo
- ✅ Convida para entrevistas de validação
- ✅ Armazena dados no Firebase para análise

## 🚀 Tecnologias

- **React 19** - Framework UI
- **Vite 7** - Build tool ultrarrápido
- **Material-UI (MUI) 7** - Componentes React prontos
- **React Router DOM** - Roteamento SPA
- **React Hook Form** - Formulários com validação
- **Firebase Firestore** - Banco de dados NoSQL
- **Docker + Nginx** - Deploy em produção
- **Google Cloud Run** - Hospedagem serverless

## 🛠️ Instalação e Desenvolvimento

### Pré-requisitos
- Node.js 18+
- npm ou yarn
- Conta no Firebase

### 1. Clone o repositório
```bash
git clone https://github.com/marceleta/lg-proprietario-facil.git
cd lg-proprietario-facil
```

### 2. Instale as dependências
```bash
npm install
```

### 3. Configure o Firebase

Crie `.env.local` na raiz:
```env
VITE_FIREBASE_API_KEY=sua-api-key
VITE_FIREBASE_AUTH_DOMAIN=seu-projeto.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=seu-projeto-id
VITE_FIREBASE_STORAGE_BUCKET=seu-projeto.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abc123
```

### 4. Execute localmente
```bash
npm run dev
```

Acesse: http://localhost:5173

### 5. Build para produção
```bash
npm run build
npm run preview
```

## 🚀 Deploy no Google Cloud Run

Consulte o arquivo [DEPLOY.md](./DEPLOY.md) para instruções completas de deploy.

**Resumo:**
```bash
gcloud run deploy locador-facil \
  --source . \
  --platform managed \
  --region southamerica-east1 \
  --allow-unauthenticated
```

## 📊 Estrutura de Dados (Firestore)

### Coleção: `leads`
```javascript
{
  nome: "João Silva",
  whatsapp: "(11) 99999-9999",
  createdAt: Timestamp,
  source: "landing_page",
  status: "new"
}
```

## 📄 Licença

Propriedade de Marcelo. Todos os direitos reservados.

---

**Desenvolvido com ❤️ para validar o Locador Fácil**


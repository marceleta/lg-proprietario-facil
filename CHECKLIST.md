# ✅ Checklist de Lançamento - Locador Fácil

## 🔧 CONFIGURAÇÃO INICIAL

### Firebase
- [ ] Conta Firebase criada
- [ ] Projeto Firebase criado
- [ ] Firestore Database ativado (região: southamerica-east1)
- [ ] Regras de segurança configuradas
- [ ] Arquivo `.env.local` criado com credenciais
- [ ] Testado salvamento de lead localmente

### Google Cloud
- [ ] Conta GCP criada
- [ ] Billing ativado
- [ ] Projeto GCP criado (pode ser o mesmo do Firebase)
- [ ] Cloud Build API ativada
- [ ] Cloud Run API ativada
- [ ] gcloud CLI instalado e configurado

## 🎨 PERSONALIZAÇÃO

### Conteúdo
- [ ] Revisado todos os textos da landing page
- [ ] Verificado se faz sentido para o público-alvo
- [ ] Ajustado valores dos planos (se necessário)
- [ ] Personalizado FAQs com dúvidas reais

### Links e Contatos
- [ ] Número de WhatsApp atualizado em `ThankYouPage.jsx`
- [ ] Link do Calendly configurado em `ThankYouPage.jsx`
- [ ] Email de contato atualizado (se aplicável)
- [ ] Links de redes sociais adicionados (se aplicável)

### Branding
- [ ] Favicon personalizado em `/public`
- [ ] Logo criado (se tiver)
- [ ] Open Graph image para compartilhamento social
- [ ] Cores do tema ajustadas (se necessário)

## 🧪 TESTES LOCAIS

### Funcionalidades
- [ ] Página inicial carrega corretamente
- [ ] Todos os CTAs abrem o formulário
- [ ] Formulário valida campos vazios
- [ ] Máscara de WhatsApp funciona
- [ ] Lead é salvo no Firebase
- [ ] Redireciona para `/obrigado` após cadastro
- [ ] Página de obrigado exibe mensagem correta
- [ ] Links de WhatsApp e Calendly funcionam
- [ ] Botão "voltar" retorna para home

### Responsividade
- [ ] Testado em celular (375px)
- [ ] Testado em tablet (768px)
- [ ] Testado em desktop (1920px)
- [ ] CTA fixo aparece apenas no mobile
- [ ] Botão scroll-to-top funciona
- [ ] Menu/navegação responsiva (se tiver)

### Performance
- [ ] Build completa sem erros (`npm run build`)
- [ ] Tamanho do bundle aceitável (< 500KB)
- [ ] Imagens otimizadas (se tiver)
- [ ] Fontes carregam corretamente
- [ ] Sem console errors no navegador

## 🚀 DEPLOY

### Pré-Deploy
- [ ] `.env.local` não está commitado no Git
- [ ] `.gitignore` configurado corretamente
- [ ] Build de produção testada localmente (`npm run preview`)
- [ ] Dockerfile testado localmente (opcional)

### Deploy Cloud Run
- [ ] Deploy executado com sucesso
- [ ] URL do Cloud Run anotada
- [ ] Serviço está público (unauthenticated)
- [ ] Health check respondendo (`/health`)
- [ ] Aplicação carrega na URL do Cloud Run

### Pós-Deploy
- [ ] Testado formulário em produção
- [ ] Lead de teste salvo no Firebase
- [ ] Redirecionamento funciona em produção
- [ ] Links externos funcionam
- [ ] Performance testada (Lighthouse > 80)

## 📊 ANALYTICS E TRACKING

### Google Analytics
- [ ] Conta GA4 criada
- [ ] Measurement ID obtido
- [ ] Script instalado no `index.html`
- [ ] Testado envio de eventos
- [ ] Configurado evento de conversão (lead)

### Facebook Pixel (Opcional)
- [ ] Conta Business Manager criada
- [ ] Pixel criado
- [ ] Código instalado no `index.html`
- [ ] Testado com Facebook Pixel Helper
- [ ] Evento de conversão configurado

### Hotjar/Microsoft Clarity (Opcional)
- [ ] Ferramenta de heatmap instalada
- [ ] Gravação de sessões ativada
- [ ] Privacidade configurada

## 🎯 VALIDAÇÃO E TESTES

### Antes de Rodar Anúncios
- [ ] 5 amigos/familiares testaram
- [ ] Feedback coletado e ajustes feitos
- [ ] Tempo médio na página > 1 minuto
- [ ] Taxa de rejeição < 70%
- [ ] Formulário converteu pelo menos 1x

### Estratégia de Ads
- [ ] Orçamento definido (ex: R$ 200)
- [ ] Público-alvo segmentado
- [ ] Criativos preparados
- [ ] Textos de anúncio revisados
- [ ] Landing page URL configurada nos ads

### Meta de Validação
- [ ] Meta de visitas definida (ex: 100)
- [ ] Meta de conversão definida (ex: 5%)
- [ ] Meta de entrevistas definida (ex: 2-3)
- [ ] Planilha de tracking criada

## 🔒 SEGURANÇA E COMPLIANCE

### Dados e Privacidade
- [ ] Política de Privacidade criada (se aplicável)
- [ ] LGPD considerada (se armazenar dados de brasileiros)
- [ ] Aviso de cookies instalado (se usar analytics)
- [ ] Dados no Firebase protegidos com regras

### Backup
- [ ] Backup automático do Firestore ativado
- [ ] Código versionado no Git
- [ ] Repository backup configurado (GitHub/GitLab)

## 📱 SEO E SOCIAL

### Meta Tags
- [ ] Title otimizado
- [ ] Meta description preenchida
- [ ] Keywords relevantes
- [ ] Open Graph tags (Facebook)
- [ ] Twitter Card tags
- [ ] Canonical URL configurada

### Domínio (Opcional)
- [ ] Domínio personalizado comprado
- [ ] DNS configurado
- [ ] SSL ativo (automático no Cloud Run)
- [ ] Redirect de www para não-www (ou vice-versa)

## 🎁 OFERTA E INCENTIVOS

### Validação da Oferta
- [ ] "3 meses grátis" está claro e visível
- [ ] Valor da economia destacado
- [ ] Urgência/escassez comunicada (se aplicável)
- [ ] CTA usa linguagem de benefício

### Entrevistas
- [ ] Roteiro de perguntas preparado
- [ ] Calendly configurado com slots disponíveis
- [ ] WhatsApp ativo e monitorado
- [ ] Bônus surpresa para entrevistados definido

## 📈 MONITORAMENTO

### Diário (primeiros 7 dias)
- [ ] Verificar leads no Firebase
- [ ] Responder WhatsApp dos interessados
- [ ] Monitorar métricas do GA4
- [ ] Verificar performance dos anúncios
- [ ] Ajustar orçamento se necessário

### Semanal
- [ ] Analisar taxa de conversão
- [ ] Revisar heatmaps (se tiver)
- [ ] Entrevistar leads
- [ ] Coletar feedback
- [ ] Documentar aprendizados

### Decisão de Validação (após 2-4 semanas)
- [ ] Atingiu meta de cadastros?
- [ ] Taxa de conversão > 3%?
- [ ] Leads demonstraram interesse real?
- [ ] Feedback positivo nas entrevistas?
- [ ] Vale a pena construir o MVP?

## 🎉 PRÓXIMOS PASSOS (SE VALIDADO)

- [ ] Documentar todos os aprendizados
- [ ] Criar especificação técnica do MVP
- [ ] Definir roadmap de desenvolvimento
- [ ] Planejar beta fechado
- [ ] Preparar onboarding dos early adopters
- [ ] Celebrar a validação! 🎊

---

## 💡 Dica Final

**Não precisa ser perfeito, precisa ser lançado!**

Fake Door é sobre validação rápida. Se você marcou pelo menos 80% dos itens críticos (Firebase, Deploy, Testes), você está pronto para começar.

Lance, aprenda, itere. 🚀

---

**Data de conclusão**: ___/___/_____

**Lançado por**: ___________________

**URL do projeto**: _________________________________

#!/bin/bash

# 🚀 Script de Deploy Rápido - Locador Fácil
# Execute: bash deploy.sh

set -e

echo "🏠 Locador Fácil - Deploy Script"
echo "================================"
echo ""

# Cores
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Função de erro
error_exit() {
    echo -e "${RED}❌ Erro: $1${NC}" 1>&2
    exit 1
}

# Verificar se gcloud está instalado
if ! command -v gcloud &> /dev/null; then
    error_exit "Google Cloud SDK não está instalado. Instale em: https://cloud.google.com/sdk/docs/install"
fi

# Obter configuração atual
PROJECT_ID=$(gcloud config get-value project 2>/dev/null)
REGION="southamerica-east1"
SERVICE_NAME="locador-facil"

echo -e "${BLUE}📋 Configuração Atual:${NC}"
echo "  Projeto: ${PROJECT_ID:-'Não configurado'}"
echo "  Região: ${REGION}"
echo "  Serviço: ${SERVICE_NAME}"
echo ""

# Verificar se projeto está configurado
if [ -z "$PROJECT_ID" ]; then
    echo -e "${RED}⚠️  Nenhum projeto configurado.${NC}"
    echo ""
    read -p "Digite o ID do seu projeto GCP: " PROJECT_ID
    gcloud config set project "$PROJECT_ID" || error_exit "Falha ao configurar projeto"
fi

# Menu de opções
echo -e "${BLUE}Escolha uma opção:${NC}"
echo "  1) Deploy no Cloud Run (build automático)"
echo "  2) Build local apenas (testar)"
echo "  3) Ver logs do serviço"
echo "  4) Ver detalhes do serviço"
echo "  5) Deletar serviço"
echo "  0) Sair"
echo ""
read -p "Opção: " option

case $option in
    1)
        echo ""
        echo -e "${GREEN}🚀 Iniciando deploy...${NC}"
        echo ""
        
        # Ativar APIs necessárias
        echo "Ativando APIs necessárias..."
        gcloud services enable cloudbuild.googleapis.com run.googleapis.com --quiet
        
        # Deploy
        gcloud run deploy "$SERVICE_NAME" \
            --source . \
            --platform managed \
            --region "$REGION" \
            --allow-unauthenticated \
            --memory 512Mi \
            --cpu 1 \
            --max-instances 10 \
            --port 8080 \
            --quiet
        
        echo ""
        echo -e "${GREEN}✅ Deploy concluído!${NC}"
        echo ""
        
        # Obter URL
        SERVICE_URL=$(gcloud run services describe "$SERVICE_NAME" --region="$REGION" --format='value(status.url)' 2>/dev/null)
        
        if [ -n "$SERVICE_URL" ]; then
            echo -e "${GREEN}🌐 URL do serviço:${NC}"
            echo "  $SERVICE_URL"
            echo ""
            echo "Deseja abrir no navegador? (s/n)"
            read -p "> " open_browser
            if [ "$open_browser" = "s" ]; then
                xdg-open "$SERVICE_URL" 2>/dev/null || open "$SERVICE_URL" 2>/dev/null || echo "Abra manualmente: $SERVICE_URL"
            fi
        fi
        ;;
        
    2)
        echo ""
        echo -e "${GREEN}🔨 Testando build local...${NC}"
        echo ""
        
        # Instalar dependências
        echo "Instalando dependências..."
        npm install
        
        # Build
        echo "Executando build..."
        npm run build
        
        echo ""
        echo -e "${GREEN}✅ Build concluído!${NC}"
        echo "Arquivos em: ./dist"
        echo ""
        echo "Deseja testar localmente? (s/n)"
        read -p "> " test_local
        if [ "$test_local" = "s" ]; then
            echo "Iniciando servidor local..."
            npm run preview
        fi
        ;;
        
    3)
        echo ""
        echo -e "${GREEN}📋 Logs do serviço:${NC}"
        echo ""
        gcloud run services logs read "$SERVICE_NAME" --region="$REGION" --limit=50
        ;;
        
    4)
        echo ""
        echo -e "${GREEN}ℹ️  Detalhes do serviço:${NC}"
        echo ""
        gcloud run services describe "$SERVICE_NAME" --region="$REGION"
        ;;
        
    5)
        echo ""
        echo -e "${RED}⚠️  ATENÇÃO: Isso vai deletar o serviço permanentemente!${NC}"
        read -p "Tem certeza? Digite 'sim' para confirmar: " confirm
        if [ "$confirm" = "sim" ]; then
            gcloud run services delete "$SERVICE_NAME" --region="$REGION" --quiet
            echo -e "${GREEN}✅ Serviço deletado.${NC}"
        else
            echo "Operação cancelada."
        fi
        ;;
        
    0)
        echo "Saindo..."
        exit 0
        ;;
        
    *)
        error_exit "Opção inválida"
        ;;
esac

echo ""
echo -e "${GREEN}✨ Concluído!${NC}"

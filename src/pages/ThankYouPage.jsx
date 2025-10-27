import { Box, Container, Typography, Stack, Button, Paper } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import { useNavigate, } from 'react-router-dom';
import React from 'react';

const ThankYouPage = () => {
  const navigate = useNavigate();

  // TODO: Substitua pelo link do seu Calendly ou agendamento
  const calendlyLink = 'https://calendly.com/seu-usuario/15min';
  
  // TODO: Substitua pelo seu número de WhatsApp (formato: 5511999999999)
  const whatsappNumber = '5587988443764';
  const whatsappMessage = encodeURIComponent(
    'Olá! Me cadastrei no Locador Fácil e gostaria de conversar sobre como gerencio meus aluguéis hoje.'
  );

  // Google ads conversion tracking
  React.useEffect(() => {
    // Push an event to dataLayer so GTM can handle the conversion tag.
    // Configure a GTM trigger/tag that listens for event: 'lead' and fires your Google Ads conversion.
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({
      event: 'lead',
      event_category: 'signup',
      event_label: 'lead_form'
    });
  },[]);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        bgcolor: 'background.default',
        py: { xs: 6, md: 10 },
      }}
    >
      <Container maxWidth="md">
        <Stack spacing={6} alignItems="center">
          {/* Ícone de Sucesso */}
          <CheckCircleIcon
            sx={{
              fontSize: { xs: 80, md: 120 },
              color: 'success.main',
            }}
          />

          {/* Título Principal */}
          <Stack spacing={2} textAlign="center">
            <Typography
              variant="h2"
              fontWeight={700}
              color="text.primary"
              sx={{ fontSize: { xs: '2rem', md: '3rem' } }}
            >
              🎉 Obrigado pelo seu interesse!
              <br />
              Você está na lista.
            </Typography>
            <Typography variant="h5" color="text.secondary" sx={{ maxWidth: '700px' }}>
              Seu cadastro foi realizado com sucesso!
            </Typography>
          </Stack>

          {/* Card Principal - Transparência e Exclusividade */}
          <Paper
            elevation={3}
            sx={{
              p: { xs: 3, md: 5 },
              borderRadius: 3,
              maxWidth: '800px',
              width: '100%',
              border: '2px solid',
              borderColor: 'primary.main',
            }}
          >
            <Stack spacing={4}>
              <Box>
                <Typography variant="h4" fontWeight={700} color="primary.main" gutterBottom>
                  O que acontece agora?
                </Typography>
                <Typography variant="body1" color="text.secondary" paragraph>
                  O <strong>Locador Fácil</strong> está atualmente em fase final de testes com um grupo 
                  fechado de locadores. Por ter se cadastrado, você não só garantiu seus{' '}
                  <strong style={{ color: '#38A169' }}>3 meses grátis</strong> no lançamento, 
                  como também terá <strong>prioridade no acesso</strong>.
                </Typography>
              </Box>

              {/* Benefícios */}
              <Box
                sx={{
                  p: 3,
                  bgcolor: 'success.light',
                  borderRadius: 2,
                }}
              >
                <Typography variant="h6" fontWeight={700} color="success.dark" gutterBottom>
                  ✅ Você garantiu:
                </Typography>
                <Stack spacing={1}>
                  <Typography variant="body1" color="text.primary">
                    • <strong>3 meses grátis</strong>
                  </Typography>
                  <Typography variant="body1" color="text.primary">
                    • <strong>Acesso prioritário</strong> assim que lançarmos
                  </Typography>
                  <Typography variant="body1" color="text.primary">
                    • <strong>Suporte VIP</strong> durante o período de teste
                  </Typography>
                </Stack>
              </Box>

              {/* Separador */}
              <Box sx={{ borderTop: '2px dashed', borderColor: 'divider', my: 3 }} />

              {/* Convite para Entrevista */}
              <Box>
                <Typography variant="h5" fontWeight={700} color="text.primary" gutterBottom>
                  📞 Ajude-nos a construir a ferramenta perfeita para você
                </Typography>
                <Typography variant="body1" color="text.secondary" paragraph>
                  Para garantir que o Locador Fácil resolva <strong>exatamente</strong> o seu maior 
                  problema, eu adoraria conversar com você por <strong>15 minutos</strong>. 
                </Typography>
                <Typography variant="body1" color="text.secondary" paragraph>
                  <strong>Você estaria disposto a me contar como você gerencia seus aluguéis hoje?</strong>
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>
                  Essa conversa é super informal e não é uma ligação de vendas. Quero entender suas necessidades para
                  construir a melhor solução possível.
                </Typography>
              </Box>

              {/* CTAs de Contato */}
              <Stack spacing={2}>
                <Button
                  variant="contained"
                  size="large"
                  fullWidth
                  startIcon={<WhatsAppIcon />}
                  href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{
                    py: 2,
                    fontSize: '1.125rem',
                    fontWeight: 700,
                    bgcolor: '#25D366',
                    color: 'white',
                    '&:hover': {
                      bgcolor: '#128C7E',
                    },
                  }}
                >
                  Conversar pelo WhatsApp (15 min)
                </Button>

              </Stack>

            </Stack>
          </Paper>

          {/* Card Secundário - O que vem por aí */}
          <Paper
            elevation={1}
            sx={{
              p: { xs: 3, md: 4 },
              borderRadius: 3,
              maxWidth: '800px',
              width: '100%',
              bgcolor: 'background.paper',
            }}
          >
            <Stack spacing={3}>
              <Typography variant="h5" fontWeight={700} color="text.primary">
                📅 Próximos Passos
              </Typography>
              <Stack spacing={2}>
                <Box>
                  <Typography variant="body1" color="text.primary" fontWeight={600}>
                    1. Nas próximas semanas
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Vamos te manter atualizado sobre o desenvolvimento e data de lançamento
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body1" color="text.primary" fontWeight={600}>
                    2. No lançamento
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Você receberá acesso prioritário antes de todo mundo + seus 3 meses grátis
                  </Typography>
                </Box>
              </Stack>
            </Stack>
          </Paper>

          {/* Botão Voltar */}
          <Button
            variant="text"
            onClick={() => navigate('/')}
            sx={{ mt: 4 }}
          >
            ← Voltar para a página inicial
          </Button>
        </Stack>
      </Container>
    </Box>
  );
};

export default ThankYouPage;

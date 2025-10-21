import { Box, Container, Typography, Stack, Paper } from '@mui/material';
import LooksOneIcon from '@mui/icons-material/LooksOne';
import LooksTwoIcon from '@mui/icons-material/LooksTwo';
import Looks3Icon from '@mui/icons-material/Looks3';

const HowItWorksSection = () => {
  const steps = [
    {
      icon: <LooksOneIcon sx={{ fontSize: 64, color: 'primary.main' }} />,
      title: '1. Centralize sua Gestão',
      description: 'Adicione seus imóveis e inquilinos uma única vez. Nosso assistente de configuração organiza tudo em um painel simples em menos de 5 minutos.',
    },
    {
      icon: <LooksTwoIcon sx={{ fontSize: 64, color: 'primary.main' }} />,
      title: '2. Ative o Piloto Automático',
      description: 'Defina a data de vencimento e os lembretes automáticos. O sistema cuida do resto.',
    },
    {
      icon: <Looks3Icon sx={{ fontSize: 64, color: 'primary.main' }} />,
      title: '3. Relaxe e Veja Acontecer',
      description: 'Receba notificações de "Pagamento Recebido" em vez de "Cadê o comprovante?". Tenha relatórios de lucro claros e a saúde da sua carteira na palma da mão.',
    },
  ];

  return (
    <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        <Stack spacing={8} alignItems="center">
          {/* Título da Seção */}
          <Stack spacing={2} textAlign="center" maxWidth="800px">
            <Typography
              variant="overline"
              sx={{ color: 'primary.main', fontWeight: 700, fontSize: '1rem' }}
            >
              Simples como 1-2-3
            </Typography>
            <Typography variant="h2" color="text.primary" sx={{ fontWeight: 700 }}>
              Como Funciona?
            </Typography>
            <Typography variant="h5" color="text.secondary">
              Você não precisa ser expert em tecnologia. Se você sabe usar WhatsApp, 
              sabe usar o Locador Fácil.
            </Typography>
          </Stack>

          {/* Steps */}
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            spacing={{ xs: 4, md: 3 }}
            sx={{ width: '100%', maxWidth: '1200px' }}
          >
            {steps.map((step, index) => (
              <Box key={index} sx={{ flex: 1, position: 'relative' }}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 4,
                    height: '100%',
                    bgcolor: 'background.paper',
                    border: '2px solid',
                    borderColor: 'primary.main',
                    borderRadius: 3,
                    textAlign: 'center',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 12px 24px rgba(49, 130, 206, 0.2)',
                    },
                  }}
                >
                  <Stack spacing={3} alignItems="center">
                    {step.icon}
                    <Typography variant="h4" fontWeight={700} color="text.primary">
                      {step.title}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      {step.description}
                    </Typography>
                  </Stack>
                </Paper>

                {/* Seta conectora (apenas desktop) */}
                {index < steps.length - 1 && (
                  <Box
                    sx={{
                      display: { xs: 'none', md: 'block' },
                      position: 'absolute',
                      top: '50%',
                      right: -24,
                      transform: 'translateY(-50%)',
                      fontSize: '2rem',
                      color: 'primary.main',
                      zIndex: 1,
                    }}
                  >
                    →
                  </Box>
                )}
              </Box>
            ))}
          </Stack>

          {/* Call to Action */}
          <Box
            sx={{
              p: 4,
              bgcolor: 'primary.main',
              color: 'white',
              borderRadius: 2,
              textAlign: 'center',
              maxWidth: '700px',
            }}
          >
            <Typography variant="h5" fontWeight={700} gutterBottom>
              Que tal testar tudo isso na prática?
            </Typography>
            <Typography variant="body1">
            Comece agora mesmo com 3 meses grátis. A automação completa dos seus aluguéis está a um clique de distância.
            </Typography>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
};

export default HowItWorksSection;

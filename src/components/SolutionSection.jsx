import { Box, Container, Typography, Grid, Stack } from '@mui/material';
import AutomationIcon from '@mui/icons-material/AccountBalance';
import NotificationsIcon from '@mui/icons-material/NotificationsActive';
import DescriptionIcon from '@mui/icons-material/Description';
import DashboardIcon from '@mui/icons-material/Dashboard';
import ChatIcon from '@mui/icons-material/Chat';
import SecurityIcon from '@mui/icons-material/Security';

const SolutionSection = () => {
  const features = [
    {
      icon: <AutomationIcon sx={{ fontSize: 48 }} />,
      feature: 'Cobrança Automática',
      benefit: 'Nunca mais persiga inquilino. O sistema envia lembretes automáticos 3 dias antes e no vencimento.',
    },
    {
      icon: <DescriptionIcon sx={{ fontSize: 48 }} />,
      feature: 'Envio de Comprovantes',
      benefit: 'Seu inquilino recebe a quitação no exato momento do pagamento. Profissionalismo para ele, zero trabalho para você.',
    },
    {
      icon: <NotificationsIcon sx={{ fontSize: 48 }} />,
      feature: 'Alertas Inteligentes',
      benefit: 'Receba notificação quando o aluguel for pago ou estiver atrasado. Sem surpresas.',
    },
    {
      icon: <DescriptionIcon sx={{ fontSize: 48 }} />,
      feature: 'Documentos centralizados',
      benefit: 'Dê adeus às pastas espalhadas no computador. Encontre qualquer contrato, vistoria ou documento do inquilino em segundos.',
    },
    {
      icon: <DashboardIcon sx={{ fontSize: 48 }} />,
      feature: 'Dashboard Financeiro',
      benefit: 'Veja exatamente quanto está ganhando. Relatórios claros de receita, despesas e inadimplência.',
    },
    {
      icon: <ChatIcon sx={{ fontSize: 48 }} />,
      feature: 'Portal do Inquilino',
      benefit: 'Inquilino acessa boletos, comprovantes e abre chamados. Você para de responder WhatsApp às 23h.',
    },
    {
      icon: <SecurityIcon sx={{ fontSize: 48 }} />,
      feature: 'Segurança e Backup',
      benefit: 'Todos os seus documentos seguros na nuvem. Nunca mais perca um contrato ou comprovante.',
    },
  ];

  return (
    <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.paper' }}>
      <Container maxWidth="lg">
        <Stack spacing={8} alignItems="center">
          {/* Título da Seção */}
          <Stack spacing={2} textAlign="center" maxWidth="800px">
            <Typography
              variant="overline"
              sx={{ color: 'primary.main', fontWeight: 700, fontSize: '1rem' }}
            >
              A Solução
            </Typography>
            <Typography variant="h2" color="text.primary" sx={{ fontWeight: 700 }}>
              Apresentando o{' '}
              <Box component="span" sx={{ color: 'primary.main' }}>
                Locador Fácil
              </Box>
            </Typography>
            <Typography variant="h5" color="text.secondary">
              A plataforma que coloca sua gestão no piloto automático, liberando seu tempo para o que realmente importa.
            </Typography>
          </Stack>

          {/* Grid de Features */}
          <Grid container spacing={4}>
            {features.map((item, index) => (
              <Grid item xs={12} md={6} key={index}>
                <Box
                  sx={{
                    p: 4,
                    height: '100%',
                    bgcolor: 'background.secondary',
                    borderRadius: 2,
                    border: '2px solid transparent',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      borderColor: 'primary.main',
                      transform: 'translateY(-4px)',
                      boxShadow: '0 12px 24px rgba(49, 130, 206, 0.15)',
                    },
                  }}
                >
                  <Stack spacing={2}>
                    <Box sx={{ color: 'primary.main' }}>{item.icon}</Box>
                    <Typography variant="h5" fontWeight={700} color="text.primary">
                      {item.feature}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                      {item.benefit}
                    </Typography>
                  </Stack>
                </Box>
              </Grid>
            ))}
          </Grid>

          {/* Economia Destacada */}
          <Box
            sx={{
              p: 5,
              bgcolor: 'success.light',
              borderRadius: 3,
              maxWidth: '800px',
              textAlign: 'center',
              border: '3px solid',
              borderColor: 'success.main',
            }}
          >
            <Typography variant="h3" fontWeight={700} color="success.dark" gutterBottom>
                Boletos, contratos, comunicação com inquilinos e finanças organizadas automaticamente.
            </Typography>
            <Typography variant="h6" color="success.dark">
             Deixe o sistema cuidar do trabalho operacional e foque em tomar decisões, prospectar novos imóveis ou simplesmente... relaxar.
            </Typography>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
};

export default SolutionSection;

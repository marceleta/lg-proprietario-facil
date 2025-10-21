import { Box, Container, Typography, Grid, Stack } from '@mui/material';
import CancelIcon from '@mui/icons-material/Cancel';

const ProblemSection = () => {
  const problems = [
    {
      icon: '📊',
      text: 'Manter pastas e pastas de contratos, vistorias e comprovantes espalhados pelo computador (ou pior, em papel).'
    },
    {
      icon: '📊',
      text: 'Se perder em longas conversas no WhatsApp para encontrar um comprovante, uma solicitação antiga ou um acordo.',
    },
    {
      icon: '📊',
      text: 'Gastar horas todo início de mês: gerando boleto, enviando um por um, conferindo o extrato para ver quem pagou...',
    },
    {
      icon: '🤯',
      text: 'Tem medo de esquecer a data do reajuste do aluguel (IGP-M) ou o prazo de renovação de um contrato.',
    },      
    {
      icon: '🤯',
      text: 'Chegar no fim do mês sem saber exatamente qual foi seu lucro real, descontando taxas, manutenções e inadimplência.',
    },
  ];

  return (
    <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.default' }}>
      <Container maxWidth="lg">
        <Stack spacing={6} alignItems="center">
          {/* Título da Seção */}
          <Stack spacing={2} textAlign="center" maxWidth="800px">
            <Typography
              variant="h2"
              color="text.primary"
              sx={{ fontWeight: 700 }}
            >
              Sua gestão de aluguéis ainda é assim?
            </Typography>
            <Typography variant="h6" color="text.secondary">
              A sensação de organização da planilha esconde horas de trabalho manual e o risco de erros.
            </Typography>
          </Stack>

          {/* Grid de Problemas */}
          <Grid container spacing={3} maxWidth="1000px">
            {problems.map((problem, index) => (
              <Grid item xs={12} md={6} key={index}>
                <Box
                  sx={{
                    display: 'flex',
                    gap: 2,
                    p: 3,
                    bgcolor: 'background.paper',
                    borderRadius: 2,
                    border: '1px solid',
                    borderColor: 'divider',
                    transition: 'all 0.3s ease',
                    '&:hover': {
                      borderColor: 'error.main',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  <Box sx={{ fontSize: '2rem', flexShrink: 0 }}>
                    <CancelIcon sx={{ fontSize: '2rem', color: 'error.main' }} />
                  </Box>
                  <Typography variant="body1" color="text.primary">
                    {problem.text}
                  </Typography>
                </Box>
              </Grid>
            ))}
          </Grid>

          {/* Agitação Final */}
          <Box
            sx={{
              p: 4,
              bgcolor: 'error.light',
              color: 'error.contrastText',
              borderRadius: 2,
              maxWidth: '800px',
              textAlign: 'center',
              border: '2px solid',
              borderColor: 'error.main',
            }}
          >
            <Typography variant="h5" fontWeight={700} gutterBottom>
              Cada hora gasta com burocracia é uma hora a menos focando em crescer seu patrimônio.
            </Typography>
            <Typography variant="body1">
              A planilha foi um bom começo, mas ela não foi feita para automatizar sua gestão. Ela foi feita para guardar números, e todo o trabalho pesado continua com você.
            </Typography>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
};

export default ProblemSection;

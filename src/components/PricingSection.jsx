import { Box, Container, Typography, Stack, Card, CardContent, Button } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

// Componente atualizado
const PricingSection = ({ onOpenForm }) => {
  // Atualizamos o CTA para refletir a oferta de "teste grátis"
  const plans = [
    {
      name: 'Profissional',
      price: '97,00', // Mantemos o dado, mas mudamos como exibimos
      period: '/mês',
      description: 'Ideal para proprietários com múltiplos imóveis',
      features: [
        'Imóveis ilimitados',
        'Envio de boletos automático',
        'Portal do inquilino',
        'Alertas por aplicativo',
        'Relatórios',
        'Suporte dedicado',
      ],
      cta: 'Começar meu teste grátis', // CTA muito mais claro!
      popular: true,
    },
  ];

  return (
    <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.paper' }}>
      <Container maxWidth="lg">
        <Stack spacing={8} alignItems="center">
          {/* 1. Título da Seção (Melhorado) */}
          <Stack spacing={2} textAlign="center" maxWidth="800px">
            <Typography variant="h2" color="text.primary" sx={{ fontWeight: 700 }}>
              Foque no que importa. Deixe a automação com a gente.
            </Typography>
            <Typography variant="h5" color="text.secondary">
              Um único plano com tudo que você precisa. Comece hoje com nossa oferta de lançamento.
            </Typography>
          </Stack>

          {/* 2. Oferta Especial (Mais Clara) */}
          <Box
            sx={{
              p: 3,
              bgcolor: 'warning.light', // Usar 'primary.light' ou 'success.light' pode ser mais convidativo
              borderRadius: 2,
              border: '2px dashed',
              borderColor: 'warning.main',
              maxWidth: '700px',
              textAlign: 'center',
            }}
          >
            <Typography variant="h5" fontWeight={700} color="warning.dark" gutterBottom>
              🎁 Oferta de Lançamento
            </Typography>
            <Typography variant="body1" color="text.primary">
              Cadastre-se hoje e use 100% dos recursos por <strong>3 meses grátis</strong>.
              A cobrança (R$ 97/mês) só começa após o período de teste. Cancele a qualquer momento.
            </Typography>
          </Box>

          {/* 3. Grid de Planos */}
          <Stack
            direction={{ xs: 'column', lg: 'row' }}
            spacing={3}
            sx={{ width: '100%', maxWidth: '1200px' }}
            alignItems="center"
            justifyContent="center"
          >
            {plans.map((plan, index) => (
              <Card
                key={index}
                elevation={plan.popular ? 8 : 2}
                sx={{
                  flex: 1,
                  minWidth: 320,
                  maxWidth: 380,
                  width: 360,
                  position: 'relative',
                  border: plan.popular ? '3px solid' : '1px solid',
                  borderColor: plan.popular ? 'primary.main' : 'divider',
                  borderRadius: 3,
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: plan.popular ? 12 : 6,
                  },
                }}
              >
                <CardContent sx={{ p: 4 }}>
                  <Stack spacing={3}>
                    {/* Cabeçalho do Plano */}
                    <Box>
                      <Typography variant="h4" fontWeight={700} color="text.primary" gutterBottom>
                        {plan.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {plan.description}
                      </Typography>
                    </Box>

                    {/* 4. Preço (Ajustado para a Oferta) */}
                    <Box>
                      <Typography
                        variant="h2"
                        fontWeight={700}
                        color="primary.main"
                      >
                        3 Meses Grátis
                      </Typography>
                      <Stack direction="row" alignItems="baseline" spacing={0.5}>
                        <Typography variant="h6" color="text.secondary" fontWeight={500}>
                          Depois R$
                        </Typography>
                         <Typography variant="h4" color="text.primary" fontWeight={700}>
                          {plan.price}
                        </Typography>
                         <Typography variant="h6" color="text.secondary" fontWeight={500}>
                          {plan.period}
                        </Typography>
                      </Stack>
                       <Typography variant="body2" color="text.secondary" sx={{ mt: 1}}>
                         Cancele online a qualquer momento.
                       </Typography>
                    </Box>

                    {/* Features */}
                    <Stack spacing={2}>
                      {plan.features.map((feature, idx) => (
                        <Stack key={idx} direction="row" spacing={1} alignItems="center">
                          <CheckCircleIcon sx={{ color: 'success.main', fontSize: 20 }} />
                          <Typography variant="body2" color="text.primary">
                            {feature}
                          </Typography>
                        </Stack>
                      ))}
                    </Stack>

                    {/* 5. CTA (Texto atualizado no 'plans' array) */}
                    <Button
                      variant={plan.popular ? 'contained' : 'outlined'}
                      size="large"
                      fullWidth
                      onClick={onOpenForm}
                      sx={{
                        mt: 2,
                        fontWeight: 700,
                        ...(plan.popular && {
                          bgcolor: 'primary.main',
                          '&:hover': {
                            bgcolor: 'primary.dark',
                          },
                        }),
                      }}
                    >
                      {plan.cta} 
                    </Button>
                  </Stack>
                </CardContent>
              </Card>
            ))}
          </Stack>

          {/* 6. Caixa de Garantia (REMOVIDA) */}
          {/* A caixa de 30 dias foi removida pois conflitava com os 3 meses grátis. */}
          
          {/* 7. (Opcional) Caixa de "Sem Risco" - Substituindo a garantia */}
           <Box
            sx={{
              p: 3,
              bgcolor: 'grey.100', // Um tom neutro
              borderRadius: 2,
              maxWidth: '700px',
              textAlign: 'center',
              border: '1px solid',
              borderColor: 'grey.300',
            }}
          >
            <Typography variant="h6" fontWeight={700} color="text.primary" gutterBottom>
              Comece sem compromisso
            </Typography>
            <Typography variant="body1" color="text.secondary">
             Você terá 3 meses inteiros para testar 100% da plataforma. Se não for para você,
             cancele antes da primeira cobrança. Sem contratos ou burocracia.
            </Typography>
          </Box>

        </Stack>
      </Container>
    </Box>
  );
};

export default PricingSection;
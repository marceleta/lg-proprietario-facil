import { Box, Container, Typography, Button, Stack } from '@mui/material';

const HeroSection = ({ onOpenForm }) => {
  return (
    <Box
      sx={{
        background: 'linear-gradient(135deg, #667eea 0%, #3182CE 100%)',
        color: 'white',
        py: { xs: 8, md: 12 },
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Elementos decorativos de fundo */}
      <Box
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: 0.1,
          background: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Stack spacing={4} alignItems="center" textAlign="center">
          {/* Badge de destaque */}
          <Box
            sx={{
              bgcolor: 'rgba(255, 255, 255, 0.2)',
              backdropFilter: 'blur(10px)',
              px: 3,
              py: 1,
              borderRadius: 50,
              border: '1px solid rgba(255, 255, 255, 0.3)',
            }}
          >
            <Typography variant="body2" fontWeight={600}>
              🎉 Oferta Exclusiva: 3 Meses Grátis para os Primeiros Cadastrados
            </Typography>
          </Box>

          {/* H1 - Proposição de Valor */}
          <Typography
            variant="h1"
            sx={{
              maxWidth: '900px',
              fontWeight: 700,
              textShadow: '0 2px 4px rgba(0,0,0,0.1)',
            }}
          >
            Toda a gestão dos seus imóveis em um só lugar.
            <br />
            <Box component="span" sx={{ color: '#FBD38D' }}>
              Chega de planilhas confusas e papelada!
            </Box>
          </Typography>

          {/* Subtítulo */}
          <Typography
            variant="h5"
            sx={{
              maxWidth: '700px',
              fontWeight: 400,
              opacity: 0.95,
              lineHeight: 1.6,
            }}
          >
            O Locador Fácil automatiza cobranças, documentos e comunicação com inquilinos.
          </Typography>

          {/* CTA Principal */}
          <Button
            variant="contained"
            size="large"
            onClick={onOpenForm}
            sx={{
              bgcolor: '#FBD38D',
              color: '#2D3748',
              fontSize: { xs: '1.125rem', md: '1.25rem' },
              px: { xs: 4, md: 6 },
              py: { xs: 1.5, md: 2 },
              fontWeight: 700,
              '&:hover': {
                bgcolor: '#F6AD55',
                transform: 'translateY(-2px)',
                boxShadow: '0 8px 20px rgba(251, 211, 141, 0.4)',
              },
              transition: 'all 0.3s ease',
            }}
          >
            Quero Meus 3 Meses Grátis! 🎁
          </Button>

          {/* Prova Social Mínima */}
          <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap" justifyContent="center">
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              🔒 Seus dados estão seguros
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              •
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              ⚡ Configure em menos de 5 minutos
            </Typography>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
};

export default HeroSection;

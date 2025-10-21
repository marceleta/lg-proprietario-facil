import { Box, Container, Typography, Stack, Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const FAQSection = () => {
  const faqs = [
    {
      question: 'Preciso entender de tecnologia para usar?',
      answer: 'Não! O Locador Fácil foi projetado para ser tão simples quanto usar o WhatsApp. Se você consegue enviar uma mensagem, consegue usar nossa plataforma. Temos tutoriais em vídeo e suporte para te ajudar.',
    },
    {
      question: 'Como funciona a cobrança automática?',
      answer: 'Você cadastra os dados do inquilino e a data de vencimento. O sistema envia automaticamente lembretes por email e WhatsApp 3 dias antes e no dia do vencimento. Você também é notificado quando o pagamento é confirmado.',
    },
    {
      question: 'E se eu me arrepender?',
      answer: 'Sem problema! Oferecemos 3 meses grátis para você testar sem compromisso. Além disso, temos garantia de 30 dias: se não ficar satisfeito, devolvemos 100% do valor. Você também pode cancelar a qualquer momento.',
    },
    {
      question: 'Preciso de cartão de crédito para testar?',
      answer: 'Não! Você pode se cadastrar e usar gratuitamente por 3 meses sem fornecer dados de pagamento. Só pedimos seu cartão quando você decidir continuar após o período de teste.',
    },
    {
      question: 'Meus dados estão seguros?',
      answer: 'Absolutamente. Usamos criptografia de ponta (SSL/TLS) e hospedamos tudo no Google Cloud, uma das infraestruturas mais seguras do mundo. Seus contratos e dados financeiros têm backup diário automático.',
    },
    {
      question: 'E se meu inquilino não pagar?',
      answer: 'O Locador Fácil automatiza a cobrança e envia lembretes, mas não pode forçar o pagamento (ninguém pode). Porém, você terá um histórico completo de inadimplência e poderá gerar relatórios para ação judicial se necessário.',
    },
    {
      question: 'Qual a diferença entre isso e uma planilha do Excel?',
      answer: 'Planilhas são manuais, não enviam lembretes automáticos, não têm portal do inquilino, você pode perder os dados, e precisa ficar atualizando tudo manualmente. O Locador Fácil automatiza tudo e centraliza toda a gestão em um só lugar.',
    },
    {
      question: 'Funciona em celular?',
      answer: 'Sim! Nossa plataforma é 100% responsiva. Você pode gerenciar tudo pelo celular, tablet ou computador. Acesse de qualquer lugar, a qualquer hora.',
    },
  ];

  return (
    <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: 'background.default' }}>
      <Container maxWidth="md">
        <Stack spacing={6}>
          {/* Título da Seção */}
          <Stack spacing={2} textAlign="center">
            <Typography
              variant="overline"
              sx={{ color: 'primary.main', fontWeight: 700, fontSize: '1rem' }}
            >
              Dúvidas Frequentes
            </Typography>
            <Typography variant="h2" color="text.primary" sx={{ fontWeight: 700 }}>
              Perguntas e Respostas
            </Typography>
            <Typography variant="h6" color="text.secondary">
              Tudo o que você precisa saber antes de começar
            </Typography>
          </Stack>

          {/* Acordeões de FAQ */}
          <Box>
            {faqs.map((faq, index) => (
              <Accordion
                key={index}
                elevation={0}
                sx={{
                  mb: 2,
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: '8px !important',
                  '&:before': {
                    display: 'none',
                  },
                  '&.Mui-expanded': {
                    borderColor: 'primary.main',
                  },
                }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon />}
                  sx={{
                    '& .MuiAccordionSummary-content': {
                      my: 2,
                    },
                  }}
                >
                  <Typography variant="h6" fontWeight={600} color="text.primary">
                    {faq.question}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.8 }}>
                    {faq.answer}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>

          {/* CTA Final */}
          <Box
            sx={{
              p: 4,
              bgcolor: 'primary.main',
              color: 'white',
              borderRadius: 2,
              textAlign: 'center',
            }}
          >
            <Typography variant="h5" fontWeight={700} gutterBottom>
              Ainda tem dúvidas?
            </Typography>
            <Typography variant="body1">
              Nossa equipe está pronta para te ajudar. Entre em contato pelo WhatsApp: (87) 98844-3764
            </Typography>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
};

export default FAQSection;

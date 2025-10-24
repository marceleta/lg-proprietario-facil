import { useState, useEffect } from 'react';
import { Box, Fab, Zoom } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import HeroSection from '../components/HeroSection';
import ProblemSection from '../components/ProblemSection';
import SolutionSection from '../components/SolutionSection';
import HowItWorksSection from '../components/HowItWorksSection';
import PricingSection from '../components/PricingSection';
import FAQSection from '../components/FAQSection';
import LeadForm from '../components/LeadForm';

const LandingPage = () => {
  const [formOpen, setFormOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const navigate = useNavigate();

  // Detectar scroll para mostrar botão "voltar ao topo"
  const handleScroll = () => {
    if (window.scrollY > 400) {
      setShowScrollTop(true);
    } else {
      setShowScrollTop(false);
    }
  };

  // Adicionar listener de scroll
  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Google Tag Manager
  useEffect(() => {
  // Google Tag (gtag.js)
    if (!document.getElementById("gtag-js")) {
      const script = document.createElement("script");
      script.id = "gtag-js";
      script.async = true;
      script.src = "https://www.googletagmanager.com/gtag/js?id=G-XXXXXXX";
      document.head.appendChild(script);

      const script2 = document.createElement("script");
      script2.innerHTML = `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'G-XXXXXXX');
      `;
      document.head.appendChild(script2);
    }
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleOpenForm = () => {
    setFormOpen(true);
  };

  const handleCloseForm = () => {
    setFormOpen(false);
  };

  const handleFormSuccess = () => {
    // Redirecionar para página de obrigado
    navigate('/obrigado');
  };

  return (
    <Box>
      {/* Hero Section */}
      <HeroSection onOpenForm={handleOpenForm} />

      {/* Problem Section */}
      <ProblemSection />

      {/* Solution Section */}
      <SolutionSection />

      {/* How It Works Section */}
      <HowItWorksSection />

      {/* Pricing Section */}
      <PricingSection onOpenForm={handleOpenForm} />

      {/* FAQ Section */}
      <FAQSection />

      {/* CTA Final Fixo (Sticky Footer) */}
      <Box
        sx={{
          position: 'sticky',
          bottom: 0,
          left: 0,
          right: 0,
          bgcolor: 'primary.main',
          color: 'white',
          py: 2,
          px: 3,
          boxShadow: '0 -4px 12px rgba(0,0,0,0.1)',
          zIndex: 1000,
          display: { xs: 'flex', md: 'none' }, // Apenas mobile
          justifyContent: 'center',
        }}
      >
        <Box
          component="button"
          onClick={handleOpenForm}
          sx={{
            bgcolor: '#FBD38D',
            color: '#2D3748',
            border: 'none',
            borderRadius: 2,
            px: 4,
            py: 1.5,
            fontSize: '1rem',
            fontWeight: 700,
            cursor: 'pointer',
            width: '100%',
            maxWidth: '400px',
            '&:active': {
              transform: 'scale(0.98)',
            },
          }}
        >
          Quero Meus 3 Meses Grátis! 🎁
        </Box>
      </Box>

      {/* Botão Scroll to Top */}
      <Zoom in={showScrollTop}>
        <Fab
          color="primary"
          size="medium"
          onClick={scrollToTop}
          sx={{
            position: 'fixed',
            bottom: { xs: 80, md: 24 },
            right: 24,
            zIndex: 999,
          }}
        >
          <KeyboardArrowUpIcon />
        </Fab>
      </Zoom>

      {/* Modal de Formulário */}
      <LeadForm
        open={formOpen}
        onClose={handleCloseForm}
        onSuccess={handleFormSuccess}
      />
    </Box>
  );
};

export default LandingPage;

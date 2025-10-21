import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  TextField,
  Button,
  Stack,
  Typography,
  IconButton,
  Box,
  CircularProgress,
  Alert,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useForm } from 'react-hook-form';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../config/firebase';

const LeadForm = ({ open, onClose, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const formatWhatsApp = (value) => {
    // Remove tudo que não é número
    const numbers = value.replace(/\D/g, '');
    
    // Aplica a máscara (11) 99999-9999
    if (numbers.length <= 11) {
      return numbers
        .replace(/^(\d{2})(\d)/g, '($1) $2')
        .replace(/(\d{5})(\d)/, '$1-$2');
    }
    return value;
  };

  const onSubmit = async (data) => {
    setLoading(true);
    setError('');

    try {
      // Salvar no Firebase
      await addDoc(collection(db, 'leads'), {
        nome: data.nome,
        whatsapp: data.whatsapp,
        createdAt: serverTimestamp(),
        source: 'landing_page',
        status: 'new',
      });

      // Limpar form
      reset();
      
      // Fechar modal e redirecionar
      onClose();
      onSuccess();
    } catch (err) {
      console.error('Erro ao salvar lead:', err);
      setError('Ops! Algo deu errado. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3,
          p: 2,
        },
      }}
    >
      <DialogTitle sx={{ pb: 1 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Box>
            <Typography variant="h4" fontWeight={700} color="primary.main">
              🎁 Garanta seus 3 Meses Grátis!
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Preencha os dados abaixo para entrar na lista de espera
            </Typography>
          </Box>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </Stack>
      </DialogTitle>

      <DialogContent>
        <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ mt: 2 }}>
          <Stack spacing={3}>
            {error && (
              <Alert severity="error" onClose={() => setError('')}>
                {error}
              </Alert>
            )}

            {/* Campo Nome */}
            <TextField
              label="Seu Nome Completo"
              fullWidth
              {...register('nome', {
                required: 'Por favor, informe seu nome',
                minLength: {
                  value: 3,
                  message: 'Nome deve ter pelo menos 3 caracteres',
                },
              })}
              error={!!errors.nome}
              helperText={errors.nome?.message}
              disabled={loading}
            />

            {/* Campo WhatsApp */}
            <TextField
              label="Seu WhatsApp (com DDD)"
              fullWidth
              placeholder="(11) 99999-9999"
              {...register('whatsapp', {
                required: 'Por favor, informe seu WhatsApp',
                pattern: {
                  value: /^\(\d{2}\) \d{4,5}-\d{4}$/,
                  message: 'WhatsApp inválido. Use o formato (11) 99999-9999',
                },
              })}
              onChange={(e) => {
                e.target.value = formatWhatsApp(e.target.value);
              }}
              error={!!errors.whatsapp}
              helperText={errors.whatsapp?.message || 'Vamos te enviar uma confirmação por WhatsApp'}
              disabled={loading}
            />

            {/* Benefícios */}
            <Box
              sx={{
                p: 3,
                bgcolor: 'success.light',
                borderRadius: 2,
              }}
            >
              <Typography variant="body2" fontWeight={600} color="success.dark" gutterBottom>
                ✅ O que você ganha:
              </Typography>
              <Stack spacing={0.5}>
                <Typography variant="body2" color="text.primary">
                  • 3 meses grátis em qualquer plano
                </Typography>
                <Typography variant="body2" color="text.primary">
                  • Acesso prioritário ao lançamento
                </Typography>
                <Typography variant="body2" color="text.primary">
                  • Bônus exclusivo: Guia completo de gestão de aluguéis
                </Typography>
              </Stack>
            </Box>

            {/* Botão CTA */}
            <Button
              type="submit"
              variant="contained"
              size="large"
              fullWidth
              disabled={loading}
              sx={{
                py: 2,
                fontSize: '1.125rem',
                fontWeight: 700,
                bgcolor: 'primary.main',
                '&:hover': {
                  bgcolor: 'primary.dark',
                },
              }}
            >
              {loading ? (
                <CircularProgress size={24} color="inherit" />
              ) : (
                'Quero Meus 3 Meses Grátis! 🚀'
              )}
            </Button>

            {/* Aviso de privacidade */}
            <Typography variant="caption" color="text.secondary" textAlign="center">
              🔒 Seus dados estão seguros. Não enviamos spam.
            </Typography>
          </Stack>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default LeadForm;

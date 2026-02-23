import React from 'react';
import { 
  Switch, 
  FormControlLabel, 
  Typography, 
  Box, 
  Chip,
  Tooltip,
  IconButton
} from '@mui/material';
import { 
  PlayArrow as DemoIcon, 
  Settings as ProductionIcon,
  Info as InfoIcon
} from '@mui/icons-material';
import { useDemoMode } from '../contexts/DemoModeContext';

const DemoModeToggle = () => {
  const { isDemoMode, toggleDemoMode } = useDemoMode();

  const handleToggle = () => {
    toggleDemoMode();
  };

  return (
    <Box sx={{ 
      display: 'flex', 
      alignItems: 'center', 
      gap: 1,
      p: 1,
      borderRadius: 1,
      bgcolor: isDemoMode ? 'success.light' : 'warning.light',
      border: 1,
      borderColor: isDemoMode ? 'success.main' : 'warning.main'
    }}>
      <FormControlLabel
        control={
          <Switch
            checked={isDemoMode}
            onChange={handleToggle}
            color="success"
            size="small"
          />
        }
        label={
          <Typography variant="body2" sx={{ fontWeight: 500 }}>
            Demo Mode
          </Typography>
        }
      />
      
      <Chip
        icon={isDemoMode ? <DemoIcon /> : <ProductionIcon />}
        label={isDemoMode ? 'DEMO' : 'PROD'}
        size="small"
        color={isDemoMode ? 'success' : 'warning'}
        variant="outlined"
      />
      
      <Tooltip title={
        isDemoMode 
          ? "Demo mode is active. You can login with demo credentials and view sample data."
          : "Production mode is active. Connect to your backend API."
      }>
        <IconButton size="small" sx={{ color: 'text.secondary' }}>
          <InfoIcon fontSize="small" />
        </IconButton>
      </Tooltip>
    </Box>
  );
};

export default DemoModeToggle;

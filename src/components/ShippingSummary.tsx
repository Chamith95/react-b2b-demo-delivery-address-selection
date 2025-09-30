import {
  Paper,
  Typography,
  Box,
  Divider,
  Chip,
} from '@mui/material';
import type { Address } from '../utils/types';

interface ShippingSummaryProps {
  selectedAddress: Address | null;
}

export function ShippingSummary({ selectedAddress }: ShippingSummaryProps) {
  if (!selectedAddress) {
    return (
      <Paper sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          Shipping Summary
        </Typography>
        <Typography variant="body2">
          Please select a delivery address to see shipping details.
        </Typography>
      </Paper>
    );
  }

  return (
    <Paper sx={{ p: 3, mb: 3, border: '1px solid var(--color-border-default)' }}>
      <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
        Shipping Summary
      </Typography>
      
      <Box sx={{ mb: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
          <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
            Delivery Address:
          </Typography>
          {selectedAddress.isPrimary && (
            <Chip 
              label="Primary" 
              size="small" 
              color="primary"
              variant="outlined"
              sx={{ fontWeight: 500 }}
            />
          )}
        </Box>
        
        <Box sx={{ pl: 1 }}>
          <Typography variant="body2" sx={{ fontWeight: 600 }}>
            {selectedAddress.label}
          </Typography>
          <Typography variant="body2">
            {selectedAddress.addressLine1}
          </Typography>
          {selectedAddress.addressLine2 && (
            <Typography variant="body2">
              {selectedAddress.addressLine2}
            </Typography>
          )}
          <Typography variant="body2">
            {selectedAddress.city}, {selectedAddress.state} {selectedAddress.postcode}
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ my: 2 }} />

      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
        <Typography variant="body2">Standard Shipping</Typography>
        <Typography variant="body2">$9.99</Typography>
      </Box>
      
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
        <Typography variant="body2">Estimated Delivery</Typography>
        <Typography variant="body2">3-5 business days</Typography>
      </Box>

      <Divider sx={{ my: 2 }} />

      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
          Total Shipping
        </Typography>
        <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
          $9.99
        </Typography>
      </Box>
    </Paper>
  );
}

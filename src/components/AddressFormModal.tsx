import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Alert,
} from '@mui/material';
import type { AddressInput, Address } from '../utils/types';

interface AddressFormModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (address: AddressInput) => Promise<void>;
  editingAddress?: Address | null;
}

interface FormErrors {
  label?: string;
  addressLine1?: string;
  addressLine2?: string;
  city?: string;
  state?: string;
  postcode?: string;
}

export function AddressFormModal({
  open,
  onClose,
  onSave,
  editingAddress,
}: AddressFormModalProps) {
  const [formData, setFormData] = useState<AddressInput>({
    label: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    state: '',
    postcode: '',
  });

  React.useEffect(() => {
    if (editingAddress) {
      setFormData({
        label: editingAddress.label,
        addressLine1: editingAddress.addressLine1,
        addressLine2: editingAddress.addressLine2 || '',
        city: editingAddress.city,
        state: editingAddress.state,
        postcode: editingAddress.postcode,
      });
    } else {
      setFormData({
        label: '',
        addressLine1: '',
        addressLine2: '',
        city: '',
        state: '',
        postcode: '',
      });
    }
  }, [editingAddress]);

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const handleInputChange = (field: keyof AddressInput) => (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    setFormData(prev => ({
      ...prev,
      [field]: event.target.value,
    }));
    if (errors[field as keyof FormErrors]) {
      setErrors(prev => ({
        ...prev,
        [field]: undefined,
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.label.trim()) {
      newErrors.label = 'Label is required';
    }

    if (!formData.addressLine1.trim()) {
      newErrors.addressLine1 = 'Address Line 1 is required';
    }

    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
    }

    if (!formData.state.trim()) {
      newErrors.state = 'State is required';
    }

    if (!formData.postcode.trim()) {
      newErrors.postcode = 'Postcode is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      await onSave(formData);
      handleClose();
    } catch                            {
      setSubmitError('Failed to save address. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setFormData({
      label: '',
      addressLine1: '',
      addressLine2: '',
      city: '',
      state: '',
      postcode: '',
    });
    setErrors({});
    setSubmitError(null);
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>{editingAddress ? 'Edit Address' : 'Add New Address'}</DialogTitle>
      <DialogContent>
        {submitError && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {submitError}
          </Alert>
        )}
        
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
          <TextField
            label="Label"
            value={formData.label}
            onChange={handleInputChange('label')}
            error={!!errors.label}
            helperText={errors.label}
            placeholder="e.g., Home, Office"
            required
            fullWidth
          />

          <TextField
            label="Address Line 1"
            value={formData.addressLine1}
            onChange={handleInputChange('addressLine1')}
            error={!!errors.addressLine1}
            helperText={errors.addressLine1}
            required
            fullWidth
          />

          <TextField
            label="Address Line 2 (Optional)"
            value={formData.addressLine2}
            onChange={handleInputChange('addressLine2')}
            placeholder="Apartment, suite, unit, etc."
            fullWidth
          />

          <Box sx={{ 
            display: 'flex', 
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 2 
          }}>
            <TextField
              label="City"
              value={formData.city}
              onChange={handleInputChange('city')}
              error={!!errors.city}
              helperText={errors.city}
              required
              sx={{ flex: { xs: 'none', sm: 2 } }}
              fullWidth
            />

            <TextField
              label="State"
              value={formData.state}
              onChange={handleInputChange('state')}
              error={!!errors.state}
              helperText={errors.state}
              required
              sx={{ flex: { xs: 'none', sm: 1 } }}
              fullWidth
            />

            <TextField
              label="Postcode"
              value={formData.postcode}
              onChange={handleInputChange('postcode')}
              error={!!errors.postcode}
              helperText={errors.postcode}
              required
              sx={{ flex: { xs: 'none', sm: 1 } }}
              fullWidth
            />
          </Box>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={handleClose} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button 
          onClick={handleSubmit} 
          variant="contained" 
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Saving...' : (editingAddress ? 'Update Address' : 'Save Address')}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

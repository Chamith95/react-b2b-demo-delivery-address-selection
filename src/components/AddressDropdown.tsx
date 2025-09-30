import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Typography,
  IconButton,
  Chip,
} from '@mui/material';
import {
  MoreVert,
} from '@mui/icons-material';
import type { SelectChangeEvent } from '@mui/material';
import type { Address } from '../utils/types';
import { useState } from 'react';
import { AddressSubMenu } from './AddressSubMenu';

interface AddressDropdownProps {
  addresses: Address[];
  selectedAddressId: string | null;
  onAddressChange: (addressId: string) => void;
  onEditAddress: (address: Address) => void;
  onSetPrimary: (addressId: string) => void;
  onDeleteAddress: (addressId: string) => void;
}

export function AddressDropdown({
  addresses,
  selectedAddressId,
  onAddressChange,
  onEditAddress,
  onSetPrimary,
  onDeleteAddress,
}: AddressDropdownProps) {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedAddressForMenu, setSelectedAddressForMenu] = useState<Address | null>(null);

  const handleChange = (event: SelectChangeEvent) => {
    event.stopPropagation();
    onAddressChange(event.target.value);
  };

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>, address: Address) => {
    event.stopPropagation();
    event.preventDefault();
    setAnchorEl(event.currentTarget);
    setSelectedAddressForMenu(address);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedAddressForMenu(null);
  };


  return (
    <FormControl fullWidth>
      <InputLabel id="address-select-label">Delivery Address</InputLabel>
      <Select
        labelId="address-select-label"
        value={selectedAddressId || ''}
        label="Delivery Address"
        onChange={handleChange}
      >
        {addresses.map((address) => (
          <MenuItem key={address.id} value={address.id}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', width: '100%' }}>
              <Box sx={{ flex: 1 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                  <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                    {address.label}
                  </Typography>
                  {address.isPrimary && (
                    <Chip 
                      label="Primary" 
                      size="small" 
                      color="primary"
                      variant="outlined"
                      sx={{ fontSize: '0.75rem', height: 18 }}
                    />
                  )}
                </Box>
                <Typography variant="body2">
                  {address.addressLine1}
                  {address.addressLine2 && `, ${address.addressLine2}`}
                  {`, ${address.city}, ${address.state} ${address.postcode}`}
                </Typography>
              </Box>
              <IconButton
                size="small"
                onClick={(e) => handleMenuOpen(e, address)}
                onMouseDown={(e) => e.stopPropagation()}
                sx={{ ml: 1, opacity: 0.7 , zIndex: 1000 }}
              >
                <MoreVert fontSize="small" />
              </IconButton>
            </Box>
          </MenuItem>
        ))}
      </Select>
      
      <AddressSubMenu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        selectedAddress={selectedAddressForMenu}
        onEdit={onEditAddress}
        onSetPrimary={onSetPrimary}
        onDelete={onDeleteAddress}
      />
    </FormControl>
  );
}

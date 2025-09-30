import { useState, useEffect } from 'react';
import {
  Container,
  Typography,
  Box,
  Alert,
  CircularProgress,
  Paper,
  Button,
  IconButton,
  Chip,
} from '@mui/material';
import {
  MoreVert,
} from '@mui/icons-material';
import { AddressDropdown } from '../components/AddressDropdown';
import { AddressFormModal } from '../components/AddressFormModal';
import { AddressSubMenu } from '../components/AddressSubMenu';
import { ShippingSummary } from '../components/ShippingSummary';
import type { Address, AddressInput } from '../utils/types';
import { getSavedAddresses, addAddress, editAddress, setPrimaryAddress, deleteAddress } from '../services/addressApi';

export function CheckoutAddress() {
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedAddressForMenu, setSelectedAddressForMenu] = useState<Address | null>(null);

  useEffect(() => {
    const loadAddresses = async () => {
      try {
        setLoading(true);
        const savedAddresses = await getSavedAddresses();
        setAddresses(savedAddresses);
        
        const primaryAddress = savedAddresses.find(addr => addr.isPrimary);
        if (primaryAddress) {
          setSelectedAddressId(primaryAddress.id);
        } else if (savedAddresses.length > 0) {
          setSelectedAddressId(savedAddresses[0].id);
        }
      } catch {
        setError('Failed to load addresses');
      } finally {
        setLoading(false);
      }
    };

    loadAddresses();
  }, []);

  const handleAddressChange = (addressId: string) => {
    setSelectedAddressId(addressId);
  };

  const handleAddNewAddress = () => {
    setEditingAddress(null);
    setIsModalOpen(true);
  };

  const handleEditAddress = (address: Address) => {
    setEditingAddress(address);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingAddress(null);
  };

  const handleSaveAddress = async (addressInput: AddressInput) => {
    try {
      if (editingAddress) {
     
        const updatedAddress = await editAddress(editingAddress.id, addressInput);

        setAddresses(prev => prev.map(addr => 
          addr.id === editingAddress.id ? updatedAddress : addr
        ));
      } else {
     
        const newAddress = await addAddress(addressInput);

        setAddresses(prev => [...prev, newAddress]);
        setSelectedAddressId(newAddress.id);
      }
    } catch {
      throw new Error('Failed to save address');
    }
  };

  const handleSetPrimary = async (addressId: string) => {
    try {
      await setPrimaryAddress(addressId);
      setAddresses(prev => prev.map(addr => ({
        ...addr,
        isPrimary: addr.id === addressId
      })));
    } catch {
      throw new Error('Failed to set primary address');
    }
  };

  const handleDeleteAddress = async (addressId: string) => {
    try {
      await deleteAddress(addressId);
      setAddresses(prev => prev.filter(addr => addr.id !== addressId));
      
      // If deleted address was selected, select the primary or first available address
      if (selectedAddressId === addressId) {
        const remainingAddresses = addresses.filter(addr => addr.id !== addressId);
        if (remainingAddresses.length > 0) {
          const primaryAddress = remainingAddresses.find(addr => addr.isPrimary);
          setSelectedAddressId(primaryAddress?.id || remainingAddresses[0].id);
        } else {
          setSelectedAddressId(null);
        }
      }
    } catch {
      throw new Error('Failed to delete address');
    }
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


  const selectedAddress = addresses.find(addr => addr.id === selectedAddressId) || null;

  if (loading) {
    return (
      <Container maxWidth="md" sx={{ py: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 200 }}>
          <CircularProgress />
        </Box>
      </Container>
    );
  }

  return (
    <Container 
      maxWidth="lg" 
      sx={{ 
        py: 4, 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'center', 
        minHeight: 'calc(100vh - 64px)' 
      }}
    >
      <Typography variant="h4" component="h1" sx={{ mb: 3, textAlign: 'center' }}>
        Checkout - Delivery Address
      </Typography>
      
      <Typography variant="body1" sx={{ mb: 4, textAlign: 'center' }}>
        Select or add a delivery address for your order
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' }, gap: 3 }}>
        <Box sx={{ flex: 1 }}>
          <Paper sx={{ p: 3, mb: 1 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
              Delivery Address
            </Typography>
            
            {addresses.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 3 }}>
                <Typography variant="body1">
                  No saved addresses found
                </Typography>
              </Box>
            ) : addresses.length === 1 ? (
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2" sx={{ mb: 1, fontWeight: 'bold' }}>
                  Delivery Address
                </Typography>
                <Box sx={{ 
                  p: 2, 
                  border: 1, 
                  borderColor: 'divider', 
                  borderRadius: 1,
                  position: 'relative',
                  '&:hover': {
                    backgroundColor: 'action.hover',
                  }
                }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <Box sx={{ flex: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
                          {addresses[0].label}
                        </Typography>
                        {addresses[0].isPrimary && (
                          <Chip 
                            label="Primary" 
                            size="small" 
                            color="primary"
                            variant="outlined"
                            sx={{ fontSize: '0.75rem', height: 20 }}
                          />
                        )}
                      </Box>
                      <Typography variant="body2">
                        {addresses[0].addressLine1}
                      </Typography>
                      {addresses[0].addressLine2 && (
                        <Typography variant="body2">
                          {addresses[0].addressLine2}
                        </Typography>
                      )}
                      <Typography variant="body2">
                        {addresses[0].city}, {addresses[0].state} {addresses[0].postcode}
                      </Typography>
                    </Box>
                    <IconButton
                      size="small"
                      onClick={(e) => handleMenuOpen(e, addresses[0])}
                      onMouseDown={(e) => e.stopPropagation()}
                      sx={{ ml: 1 }}
                    >
                      <MoreVert fontSize="small" />
                    </IconButton>
                  </Box>
                </Box>
              </Box>
            ) : (
              <AddressDropdown
                addresses={addresses}
                selectedAddressId={selectedAddressId}
                onAddressChange={handleAddressChange}
                onEditAddress={handleEditAddress}
                onSetPrimary={handleSetPrimary}
                onDeleteAddress={handleDeleteAddress}
              />
            )}
          </Paper>
          
          <Button 
            variant="outlined" 
            onClick={handleAddNewAddress}
            sx={{ mt: 2 }}
            fullWidth
          >
            Add New Address
          </Button>
        </Box>
        
        <Box sx={{ flex: 1 }}>
          <ShippingSummary selectedAddress={selectedAddress} />
        </Box>
      </Box>

      <AddressFormModal
        open={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveAddress}
        editingAddress={editingAddress}
      />

      <AddressSubMenu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
        selectedAddress={selectedAddressForMenu}
        onEdit={handleEditAddress}
        onSetPrimary={handleSetPrimary}
        onDelete={handleDeleteAddress}
      />
    </Container>
  );
}

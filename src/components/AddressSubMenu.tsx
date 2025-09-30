import {
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import {
  Edit,
  Star,
  StarBorder,
  Delete,
} from '@mui/icons-material';
import type { Address } from '../utils/types';

interface AddressSubMenuProps {
  anchorEl: HTMLElement | null;
  open: boolean;
  onClose: () => void;
  selectedAddress: Address | null;
  onEdit: (address: Address) => void;
  onSetPrimary: (addressId: string) => void;
  onDelete: (addressId: string) => void;
}

export function AddressSubMenu({
  anchorEl,
  open,
  onClose,
  selectedAddress,
  onEdit,
  onSetPrimary,
  onDelete,
}: AddressSubMenuProps) {
  const handleEdit = () => {
    if (selectedAddress) {
      onEdit(selectedAddress);
    }
    onClose();
  };

  const handleSetPrimary = () => {
    if (selectedAddress) {
      onSetPrimary(selectedAddress.id);
    }
    onClose();
  };

  const handleDelete = () => {
    if (selectedAddress) {
      onDelete(selectedAddress.id);
    }
    onClose();
  };

  return (
    <Menu
      anchorEl={anchorEl}
      open={open}
      onClose={onClose}
      transformOrigin={{ horizontal: 'right', vertical: 'top' }}
      anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
    >
      <MenuItem onClick={handleEdit}>
        <ListItemIcon>
          <Edit fontSize="small" />
        </ListItemIcon>
        <ListItemText>Edit</ListItemText>
      </MenuItem>
      <MenuItem 
        onClick={handleSetPrimary} 
        disabled={selectedAddress?.isPrimary}
      >
        <ListItemIcon>
          {selectedAddress?.isPrimary ? <Star fontSize="small" /> : <StarBorder fontSize="small" />}
        </ListItemIcon>
        <ListItemText>
          {selectedAddress?.isPrimary ? 'Primary' : 'Set as Primary'}
        </ListItemText>
      </MenuItem>
      <MenuItem onClick={handleDelete}>
        <ListItemIcon>
          <Delete fontSize="small" />
        </ListItemIcon>
        <ListItemText>Delete</ListItemText>
      </MenuItem>
    </Menu>
  );
}

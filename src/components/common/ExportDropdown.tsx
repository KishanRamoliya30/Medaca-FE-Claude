import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Box from '@mui/material/Box';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import TableChartIcon from '@mui/icons-material/TableChart';
import { Button, type ButtonVariant } from './Button';

export interface ExportDropdownProps {
  label: string;
  variant?: ButtonVariant;
  onExport: (format: 'csv' | 'xlsx') => void;
  disabled?: boolean;
  isExporting?: boolean;
}

export const ExportDropdown: React.FC<ExportDropdownProps> = ({
  label,
  variant = 'export',
  onExport,
  disabled = false,
  isExporting = false,
}) => {
  const { t } = useTranslation();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleSelect = (format: 'csv' | 'xlsx') => {
    handleClose();
    onExport(format);
  };

  return (
    <Box sx={{ position: 'relative', display: 'inline-block' }}>
      <Button
        variant={variant}
        onClick={handleClick}
        disabled={disabled || isExporting}
        icon={
          <ArrowDropDownIcon
            sx={{
              transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 150ms ease',
            }}
          />
        }
        iconPosition="right"
      >
        {isExporting ? t('doctorTable.exporting') : label}
      </Button>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        disableScrollLock
        slotProps={{
          paper: {
            sx: {
              minWidth: 180,
              borderRadius: '0.75rem',
              border: '1px solid #d0dfef',
              boxShadow: '0 10px 28px rgba(16, 42, 67, 0.15)',
              p: 0.5,
            },
          },
        }}
      >
        <MenuItem
          onClick={() => handleSelect('csv')}
          sx={{
            borderRadius: '0.5rem',
            fontSize: '0.83rem',
            fontWeight: 650,
            color: '#1a3654',
            '&:hover': { background: '#f0f7ff', color: '#0878f9' },
          }}
        >
          <ListItemIcon sx={{ minWidth: 32 }}>
            <InsertDriveFileIcon fontSize="small" sx={{ color: '#0878f9' }} />
          </ListItemIcon>
          <ListItemText
            slotProps={{
              primary: { sx: { fontSize: '0.83rem', fontWeight: 650 } },
            }}
          >
            {t('doctorTable.optCsv')}
          </ListItemText>
        </MenuItem>

        <MenuItem
          onClick={() => handleSelect('xlsx')}
          sx={{
            borderRadius: '0.5rem',
            fontSize: '0.83rem',
            fontWeight: 650,
            color: '#1a3654',
            '&:hover': { background: '#f0f7ff', color: '#10b981' },
          }}
        >
          <ListItemIcon sx={{ minWidth: 32 }}>
            <TableChartIcon fontSize="small" sx={{ color: '#10b981' }} />
          </ListItemIcon>
          <ListItemText
            slotProps={{
              primary: { sx: { fontSize: '0.83rem', fontWeight: 650 } },
            }}
          >
            {t('doctorTable.optExcel')}
          </ListItemText>
        </MenuItem>
      </Menu>
    </Box>
  );
};

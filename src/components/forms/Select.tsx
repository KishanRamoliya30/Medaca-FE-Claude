import { useId, type SelectHTMLAttributes } from 'react';
import MuiSelect from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import Box from '@mui/material/Box';

export interface SelectOption {
  value: string;
  label: string;
}

export function Select({
  label,
  options,
  id,
  value,
  onChange,
  disabled,
  name,
}: Omit<SelectHTMLAttributes<HTMLSelectElement>, 'onChange'> & {
  label: string;
  options: readonly SelectOption[];
  onChange?: (event: { target: { value: string; name?: string } }) => void;
}) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  return (
    <Box
      sx={{ display: 'flex', flexDirection: 'column', gap: 0.5, width: '100%' }}
    >
      <FormControl size="small" fullWidth disabled={disabled}>
        <FormLabel
          htmlFor={fieldId}
          sx={{
            fontSize: '0.78rem',
            fontWeight: 750,
            color: '#1d3e61',
            mb: 0.3,
          }}
        >
          {label}
        </FormLabel>
        <MuiSelect
          id={fieldId}
          name={name}
          value={(value as string) ?? ''}
          onChange={(e) =>
            onChange?.({ target: { value: e.target.value as string, name } })
          }
          MenuProps={{ disableScrollLock: true }}
          sx={{
            borderRadius: '0.6rem',
            backgroundColor: '#fbfdff',
            fontSize: '0.85rem',
            color: '#102d4e',
            minHeight: '38px',
            height: '38px',
          }}
        >
          {options.map((option) => (
            <MenuItem
              key={option.value}
              value={option.value}
              sx={{ fontSize: '0.85rem' }}
            >
              {option.label}
            </MenuItem>
          ))}
        </MuiSelect>
      </FormControl>
    </Box>
  );
}

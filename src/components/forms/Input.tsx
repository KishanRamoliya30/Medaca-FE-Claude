import { useId, type InputHTMLAttributes } from 'react';
import TextField from '@mui/material/TextField';
import Box from '@mui/material/Box';

export function Input({
  label,
  error,
  id,
  type = 'text',
  value,
  onChange,
  placeholder,
  disabled,
  required,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string }) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
      <TextField
        id={fieldId}
        label={label}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        error={Boolean(error)}
        helperText={error}
        size="small"
        fullWidth
        slotProps={{
          inputLabel: {
            shrink: true,
            sx: {
              fontSize: '0.78rem',
              fontWeight: 750,
              color: '#1d3e61',
              position: 'relative',
              transform: 'none',
              mb: 0.3,
            },
          },
        }}
        sx={{
          '& .MuiOutlinedInput-root': {
            borderRadius: '0.6rem',
            backgroundColor: '#fbfdff',
            minHeight: '38px',
          },
        }}
        {...(props as object)}
      />
    </Box>
  );
}

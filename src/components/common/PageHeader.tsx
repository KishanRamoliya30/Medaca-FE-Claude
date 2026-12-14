import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export function PageHeader({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <Box sx={{ maxWidth: 760, mb: 4 }}>
      <Typography
        variant="h1"
        sx={{
          fontSize: { xs: '2rem', sm: '2.8rem', md: '3.4rem' },
          lineHeight: 1.15,
          letterSpacing: '-0.04em',
          color: '#102d4e',
          mb: 1,
        }}
      >
        {title}
      </Typography>
      {description && (
        <Typography
          variant="body1"
          sx={{ color: '#486158', fontSize: '1.05rem' }}
        >
          {description}
        </Typography>
      )}
    </Box>
  );
}

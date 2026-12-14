import { Link as RouterLink } from 'react-router';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import LockOutlinedIcon from '@mui/icons-material/LockOutlined';
import { Icon, type IconName } from './Icon';

interface FunctionMenuItemProps {
  description: string;
  icon: IconName;
  title: string;
  to?: string;
  onClick?: () => void;
  variant?: 'primary' | 'logout';
  restricted?: boolean;
}

export function FunctionMenuItem({
  description,
  icon,
  title,
  to,
  onClick,
  variant = 'primary',
  restricted = false,
}: FunctionMenuItemProps) {
  const isLogout = variant === 'logout';

  const actionProps = onClick
    ? { onClick }
    : { component: RouterLink, to: to || '#' };

  return (
    <Card
      variant="outlined"
      sx={{
        borderRadius: '1rem',
        borderColor: restricted ? '#fca5a5' : isLogout ? '#bfe8ea' : '#d9e4ee',
        background: restricted
          ? 'linear-gradient(100deg, #fff5f5, #ffffff)'
          : isLogout
            ? 'linear-gradient(100deg, #effcfc, #f9ffff)'
            : 'rgba(255, 255, 255, 0.94)',
        boxShadow: '0 8px 24px rgba(22, 67, 111, 0.08)',
        opacity: restricted ? 0.85 : 1,
        transition:
          'transform 180ms ease, border-color 180ms ease, box-shadow 180ms ease',
        mt: isLogout ? 1 : 0,
        '&:hover': {
          transform: 'translateY(-3px)',
          borderColor: restricted
            ? '#ef4444'
            : isLogout
              ? '#05aeb8'
              : '#9dcbfb',
          boxShadow: '0 18px 50px rgba(22, 67, 111, 0.12)',
          '& .menu-arrow': {
            transform: 'translateX(3px)',
          },
        },
      }}
    >
      <CardActionArea
        {...actionProps}
        sx={{
          display: 'grid',
          gridTemplateColumns: 'auto minmax(0, 1fr) auto',
          alignItems: 'center',
          gap: 2.2,
          minHeight: '6rem',
          p: '1.1rem 1.25rem',
          textDecoration: 'none',
        }}
      >
        <Box
          sx={{
            width: '3.5rem',
            height: '3.5rem',
            display: 'grid',
            placeItems: 'center',
            color: '#ffffff',
            background: restricted
              ? 'linear-gradient(135deg, #ef4444, #b91c1c)'
              : isLogout
                ? 'linear-gradient(135deg, #05aeb8, #048b9a)'
                : 'linear-gradient(135deg, #0878f9, #2999ff)',
            borderRadius: '1rem',
            boxShadow: restricted
              ? '0 10px 22px rgba(239, 68, 68, 0.22)'
              : isLogout
                ? '0 10px 22px rgba(5, 174, 184, 0.20)'
                : '0 10px 22px rgba(8, 120, 249, 0.22)',
          }}
        >
          {restricted ? <LockOutlinedIcon /> : <Icon name={icon} />}
        </Box>

        <Box sx={{ display: 'grid', gap: 0.3, minWidth: 0 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography
              component="strong"
              sx={{
                color: '#102d4e',
                fontSize: '1.05rem',
                fontWeight: 750,
                overflowWrap: 'anywhere',
              }}
            >
              {title}
            </Typography>
            {restricted && (
              <Chip
                label="Restricted"
                size="small"
                sx={{
                  backgroundColor: '#fee2e2',
                  color: '#991b1b',
                  fontSize: '0.7rem',
                  fontWeight: 800,
                  height: 20,
                }}
              />
            )}
          </Box>
          <Typography
            component="span"
            sx={{
              color: '#60758a',
              fontSize: '0.9rem',
              overflowWrap: 'anywhere',
            }}
          >
            {description}
          </Typography>
        </Box>

        <Box
          className="menu-arrow"
          sx={{
            width: '2.4rem',
            height: '2.4rem',
            display: 'grid',
            placeItems: 'center',
            color: restricted ? '#ef4444' : isLogout ? '#087b85' : '#075ec5',
            background: restricted
              ? '#fee2e2'
              : isLogout
                ? '#dff7f8'
                : '#eaf4ff',
            borderRadius: '50%',
            transition: 'transform 180ms ease',
          }}
        >
          {restricted ? (
            <LockOutlinedIcon style={{ fontSize: 18 }} />
          ) : (
            <Icon name="arrowRight" />
          )}
        </Box>
      </CardActionArea>
    </Card>
  );
}

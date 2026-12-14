import { useTranslation } from 'react-i18next';
import React from 'react';
import Box from '@mui/material/Box';
import { styled } from '@mui/material/styles';

export interface LoaderProps {
  fullScreen?: boolean;
}

export const Loader: React.FC<LoaderProps> = ({ fullScreen = false }) => {
  const { t } = useTranslation();
  const content = (
    <StyledWrapper>
      <div
        className="loader-wrapper"
        role="status"
        aria-label={t('common.loading')}
      >
        {Array.from(t('common.loading')).map((letter, index) => (
          <span className="loader-letter" aria-hidden="true" key={index}>
            {letter}
          </span>
        ))}
        <div className="loader" />
      </div>
    </StyledWrapper>
  );

  if (fullScreen) {
    return (
      <Box
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          width: '100vw',
          height: '100vh',
          backgroundColor: 'rgba(15, 23, 42, 0.55)',
          backdropFilter: 'blur(10px)',
          zIndex: 99999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'all',
        }}
      >
        {content}
      </Box>
    );
  }

  return content;
};

const StyledWrapper = styled('div')`
  .loader-wrapper {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 180px;
    height: 180px;
    font-family: 'Inter', sans-serif;
    font-size: 1.2em;
    font-weight: 400;
    color: white;
    border-radius: 50%;
    background-color: transparent;
    user-select: none;
  }

  .loader {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    aspect-ratio: 1 / 1;
    border-radius: 50%;
    background-color: transparent;
    animation: loader-rotate 2s linear infinite;
    z-index: 0;
  }

  @keyframes loader-rotate {
    0% {
      transform: rotate(90deg);
      box-shadow:
        0 10px 20px 0 #fff inset,
        0 20px 30px 0 #ad5fff inset,
        0 60px 60px 0 #471eec inset;
    }
    50% {
      transform: rotate(270deg);
      box-shadow:
        0 10px 20px 0 #fff inset,
        0 20px 10px 0 #d60a47 inset,
        0 40px 60px 0 #311e80 inset;
    }
    100% {
      transform: rotate(450deg);
      box-shadow:
        0 10px 20px 0 #fff inset,
        0 20px 30px 0 #ad5fff inset,
        0 60px 60px 0 #471eec inset;
    }
  }

  .loader-letter {
    display: inline-block;
    opacity: 0.4;
    transform: translateY(0);
    animation: loader-letter-anim 2s infinite;
    z-index: 1;
    border-radius: 50ch;
    border: none;
  }

  .loader-letter:nth-of-type(1) {
    animation-delay: 0s;
  }
  .loader-letter:nth-of-type(2) {
    animation-delay: 0.1s;
  }
  .loader-letter:nth-of-type(3) {
    animation-delay: 0.2s;
  }
  .loader-letter:nth-of-type(4) {
    animation-delay: 0.3s;
  }
  .loader-letter:nth-of-type(5) {
    animation-delay: 0.4s;
  }
  .loader-letter:nth-of-type(6) {
    animation-delay: 0.5s;
  }
  .loader-letter:nth-of-type(7) {
    animation-delay: 0.6s;
  }

  @keyframes loader-letter-anim {
    0%,
    100% {
      opacity: 0.4;
      transform: translateY(0);
    }
    20% {
      opacity: 1;
      transform: scale(1.15);
    }
    40% {
      opacity: 0.7;
      transform: translateY(0);
    }
  }
`;

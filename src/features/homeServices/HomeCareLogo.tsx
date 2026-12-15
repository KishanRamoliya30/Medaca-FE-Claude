import logo from '@/assets/home-services/logo.svg';

interface HomeCareLogoProps {
  alt: string;
}

export function HomeCareLogo({ alt }: HomeCareLogoProps) {
  return <img src={logo} alt={alt} width={162} height={34} />;
}

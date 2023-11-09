import { Link } from 'react-router-dom';
import logo from 'src/assets/images/logos/dark-logo.jpg';
import { styled } from '@mui/material';

const LinkStyled = styled(Link)(() => ({
  height: '70px',
  width: '180px',
  overflow: 'hidden',
  display: 'block',
}));

const Logo = () => {
  return (
      <img src={logo} height={70} />
  )
};

export default Logo;

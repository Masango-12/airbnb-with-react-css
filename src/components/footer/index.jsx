import React from 'react';
import DesktopFooter from './DesktopFooter';
import MobileFooter from './MobileFooter';

const Footer = ({ isMobile }) => (
  isMobile ? <MobileFooter /> : <DesktopFooter />
);

export default Footer;

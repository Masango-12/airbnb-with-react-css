import React from 'react';
import DesktopHeader from './DesktopHeader';
import MobileHeader from './MobileHeader';

const Header = ({ isMobile }) => (
  <header className={isMobile ? "" : "site-header"}>
    {isMobile ? <MobileHeader /> : <DesktopHeader />}
  </header>
);

export default Header;

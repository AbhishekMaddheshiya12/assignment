import React from 'react';
import Container from '../common/Container';
import Button from '../common/Button';
import logo from '../../assets/icons/logo.png';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 w-full z-[100] bg-white/95 backdrop-blur-md border-b border-gray-100">
      <Container className="h-[72px] flex items-center justify-between">

        <div className="flex items-center cursor-pointer select-none">
          <img
            src={logo}
            alt="Logo"
            className="h-50 w-auto object-contain"
          />
        </div>

        <div className="flex items-center">
          <Button
            variant="primary"
            className="px-5 py-1.5 text-sm flex"
            icon={
              <div className="bg-white/20 p-1 rounded-full">
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                </svg>
              </div>
            }
          >
            +91 9901717339
          </Button>
        </div>

      </Container>
    </nav>
  );
};

export default Navbar;
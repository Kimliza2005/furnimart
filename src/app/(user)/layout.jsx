import * as React from 'react';
// mui
import { Box } from '@mui/material';
// components
import Navbar from 'src/components/layout/_main/navbar';
import Footer from 'src/components/layout/_main/footer';
import { cookies } from 'next/headers';
import ErrorMessage from 'src/components/ErrorMessage';

// Meta information
export const metadata = {
  title: 'B2B Furnimart | Wholesale Furniture for Your Business',
  description:
    'Welcome to B2B Furnimart — your trusted source for high-quality wholesale furniture. Shop with ease, enjoy seamless transactions, and grow your business with our curated collections.',
  applicationName: 'B2B Furnimart',
  authors: 'B2B Furnimart',
  keywords: 'furniture, B2B furniture, wholesale furniture, office furniture, home furniture, business furniture',
  icons: {
    icon: '/favicon.png'
  },
  openGraph: {
    images: '/opengraph-image.jpg'
  }
};

export default async function RootLayout({ children }) {
  const cookiesList = cookies();
  const hasCookie = cookiesList.get('token');

  return (
    <>
      <Navbar isAuth={hasCookie} />
      {children}
      <ErrorMessage />
      <Box sx={{ py: { xs: 5, md: 3 } }} />
      <Footer />
    </>
  );
}

import React from 'react';
import Dashboard from 'src/components/_admin/dashboard';
// Meta information
export const metadata = {
  title: 'b2bfurnimart Dashboard',
  description: 'Manage your e-commerce store with ease',
  applicationName: 'b2bfurnimart',
  authors: 'b2bfurnimart',
  keywords: 'dashboard, e-commerce, management',
  icons: {
    icon: '/favicon.png'
  }
};

export default function page() {
  return (
    <>
      <Dashboard />
    </>
  );
}

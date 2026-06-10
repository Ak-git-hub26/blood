import React from 'react';

export const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <footer className="bg-white border-t border-border-light mt-auto py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-text-muted">
          <p>© {new Date().getFullYear()} Rakt - Indian Healthcare Platform. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

// We need to import Navbar in Layout, so let's include it.
import { Navbar } from './Navbar';

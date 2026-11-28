import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Homescreen from './screens/Homescreen';
import { Outlet } from 'react-router';

const App = () =>
{
  return (
    <div className="min-h-screen flex flex-col bg-base-200 text-base-content">
      <Header />
      <main className="grow container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet></Outlet>
      </main>
      <Footer />
    </div>
  );
};

export default App;
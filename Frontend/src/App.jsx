import React from 'react'
import Navbar from './components/Navbar'
import Home from './components/Home';
import ErrorBoundary from './ErrorBoundary';
import Footer from './components/Footer';

function App() {
  return (
    <ErrorBoundary>
      <Navbar />
      <Home />
      <Footer/>
    </ErrorBoundary>
  );

}

export default App

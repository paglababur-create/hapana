import React from 'react';
import Header from './components/Header';
import NewsTicker from './components/NewsTicker';
import Hero from './components/Hero';
import Leadership from './components/Leadership';
import Library from './components/Library';
import Events from './components/Events';
import JoinForm from './components/JoinForm';
import Donation from './components/Donation';
import Footer from './components/Footer';
import { NEWS_ITEMS } from './constants';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <NewsTicker news={NEWS_ITEMS} />
      <Header />
      <main className="flex-grow">
        <Hero />
        <Leadership />
        <Donation />
        <Events />
        <Library />
        <JoinForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
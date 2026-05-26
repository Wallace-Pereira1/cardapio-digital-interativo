import React, { useEffect } from 'react';
import CardapioDigital from './components/CardapioDigital';
import './App.css';

const App: React.FC = () => {
  useEffect(() => {
    // Aplica o tema dark nativo na raiz do HTML
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <div className="w-full min-h-screen bg-zinc-50 dark:bg-zinc-950 m-0 p-0">
      <CardapioDigital />
    </div>
  );
};

export default App;
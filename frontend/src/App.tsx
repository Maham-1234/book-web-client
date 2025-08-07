import { useState } from 'react';
import './css/index.css';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? 'dark min-h-screen' : 'min-h-screen'}>
      <main className='bg-background text-foreground transition-colors duration-300 min-h-screen flex flex-col items-center justify-center px-4 py-10'>
        <h1 className='text-4xl font-bold mb-6 animate-fade-down'>
          🌈 Welcome
        </h1>

        <p className='text-muted-foreground mb-4 text-center max-w-md animate-fade'>
          This is a sample page styled with a custom TailwindCSS theme and dark
          mode support.
        </p>

        <button
          onClick={() => setDarkMode(!darkMode)}
          className='bg-primary text-primary-foreground px-6 py-2 rounded-lg shadow-md hover:scale-105 transition-transform animate-jump'
        >
          Toggle {darkMode ? 'Light' : 'Dark'} Mode
        </button>

        <div className='mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 w-full max-w-5xl animate-fade-up'>
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className='bg-card text-card-foreground border border-border p-6 rounded-xl shadow-lg hover:ring-2 hover:ring-ring transition-all'
            >
              <h2 className='text-xl font-semibold mb-2'>Card {n}</h2>
              <p className='text-muted-foreground'>
                This card demonstrates your custom variables and theme styling.
              </p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}

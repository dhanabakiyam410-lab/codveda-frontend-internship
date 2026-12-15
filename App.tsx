import { useState } from 'react';
import './App.css';

function App() {
  const [page, setPage] = useState('Home');

  const content: Record<string, string> = {
    Home: 'Welcome to NEXORA Technologies. We create modern digital solutions for everyone.',
    About:
      'NEXORA Technologies is focused on creating simple and innovative technology solutions.',
    Services: 'We provide Web Development, UI Design and Digital Solutions.',
    Contact: 'Email: contact@nexora.com | Phone: 9876543210',
  };

  return (
    <div className="app">
      <header>
        <h2>NEXORA Technologies</h2>
        <nav>
          {['Home', 'About', 'Services', 'Contact'].map((item) => (
            <button
              key={item}
              className={page === item ? 'active' : ''}
              onClick={() => setPage(item)}
            >
              {item}
            </button>
          ))}
        </nav>
      </header>

      <main>
        <h1>{page}</h1>
        <p>{content[page]}</p>
      </main>

      <footer>
        <p>© 2026 NEXORA Technologies. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;

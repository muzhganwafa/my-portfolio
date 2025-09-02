import React, { useState, useEffect } from 'react';
import ContactForm from './pages/ContactForm';
import FeedbackWall from './pages/FeedbackWall';
import Projects from './pages/Projects';

function App() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

  useEffect(() => {
    document.body.dataset.theme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <nav style={{ marginBottom: '20px' }}>
        <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
          Change View
        </button>
      </nav>

      <h1>My Interactive Portfolio</h1>

      <section>
        <h2>Contact Me</h2>
        <ContactForm />
      </section>

      <section>
        <h2>Feedback Wall</h2>
        <FeedbackWall />
      </section>

      <section>
        <h2>Projects</h2>
        <Projects />
      </section>
    </div>
  );
}

export default App;

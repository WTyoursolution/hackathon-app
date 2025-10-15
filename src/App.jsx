// App.jsx
import { useState } from 'react';
import Home from './pages/Home';
import DataList from './pages/DataList';
import About from './pages/About';

function App() {
  // Track which page to show
  const [currentPage, setCurrentPage] = useState('home');

  // Three separate functions to change pages
  function goToHomePage() {
    setCurrentPage('home');
  }
  
  function goToDataListPage() {
    setCurrentPage('list');
  }
  
  function goToAboutPage() {
    setCurrentPage('about');
  }

  // Decide which page to show using if statements
  let content = <Home />;
  if (currentPage === 'home'){
    content = <Home />
  }
  else if (currentPage === 'list') {
    content = <DataList />;
  } else if (currentPage === 'about') {
    content = <About />;
  } 

  return (
    <>
      <header>
        <nav>
          <button onClick={goToHomePage}>Home</button>
          <button onClick={goToDataListPage}>Data List</button>
          <button onClick={goToAboutPage}>About</button>
        </nav>
      </header>
      <div className="app">
        {content}
      </div>
    </>
  );
}

export default App;
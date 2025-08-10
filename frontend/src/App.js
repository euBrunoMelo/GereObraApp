import 'bootstrap/dist/css/bootstrap.min.css';
import React from 'react';
import KanbanBoard from './components/KanbanBoard';

function App() {
  return (
    <div className="App">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">GereObra</a>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav">
              <li className="nav-item">
                <a className="nav-link active" aria-current="page" href="#">Dashboard</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">Orçamentos</a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">Contatos</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <main className="container mt-4">
        <KanbanBoard />
      </main>
    </div>
  );
}

export default App;
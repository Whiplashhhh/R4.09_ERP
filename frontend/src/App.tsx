import { useState } from 'react';
import { ClientsPage } from './features/clients/ClientsPage';
import { ArticlesPage } from './features/articles/ArticlesPage';
import { DevisPage } from './features/devis/DevisPage';

type Page = 'clients' | 'articles' | 'devis';

function App() {
  const [page, setPage] = useState<Page>('clients');

  return (
    <main>
      <nav className="tabs">
        <button
          className={page === 'clients' ? 'tab active' : 'tab'}
          onClick={() => setPage('clients')}
        >
          Clients
        </button>
        <button
          className={page === 'articles' ? 'tab active' : 'tab'}
          onClick={() => setPage('articles')}
        >
          Articles
        </button>
        <button
          className={page === 'devis' ? 'tab active' : 'tab'}
          onClick={() => setPage('devis')}
        >
          Devis
        </button>
      </nav>
      {page === 'clients' && <ClientsPage />}
      {page === 'articles' && <ArticlesPage />}
      {page === 'devis' && <DevisPage />}
    </main>
  );
}

export default App;

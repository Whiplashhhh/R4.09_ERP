import { useState } from 'react';
import { ClientsPage } from './features/clients/ClientsPage';
import { ArticlesPage } from './features/articles/ArticlesPage';

type Page = 'clients' | 'articles';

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
      </nav>
      {page === 'clients' && <ClientsPage />}
      {page === 'articles' && <ArticlesPage />}
    </main>
  );
}

export default App;

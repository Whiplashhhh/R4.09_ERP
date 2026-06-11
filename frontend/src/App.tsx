import { useState } from 'react';
import { DashboardPage } from './features/dashboard/DashboardPage';
import { ClientsPage } from './features/clients/ClientsPage';
import { ArticlesPage } from './features/articles/ArticlesPage';
import { DevisPage } from './features/devis/DevisPage';

type Page = 'dashboard' | 'clients' | 'articles' | 'devis';

const PAGES: { id: Page; label: string }[] = [
  { id: 'dashboard', label: 'Tableau de bord' },
  { id: 'clients', label: 'Clients' },
  { id: 'articles', label: 'Articles' },
  { id: 'devis', label: 'Devis' },
];

function App() {
  const [page, setPage] = useState<Page>('dashboard');

  return (
    <>
      <header className="topbar">
        <span className="brand">Mini ERP</span>
        <nav className="tabs">
          {PAGES.map((p) => (
            <button
              key={p.id}
              className={page === p.id ? 'tab active' : 'tab'}
              onClick={() => setPage(p.id)}
            >
              {p.label}
            </button>
          ))}
        </nav>
      </header>
      <main>
        {page === 'dashboard' && <DashboardPage />}
        {page === 'clients' && <ClientsPage />}
        {page === 'articles' && <ArticlesPage />}
        {page === 'devis' && <DevisPage />}
      </main>
    </>
  );
}

export default App;

import { Suspense, type ComponentType } from 'react';
import { Outlet, Route, Routes } from 'react-router-dom';
import Layout from './Layout';
import Meta from './Meta';
import { ROUTES } from './routes';

export type PageTable = Record<string, { Page: ComponentType; legacy: boolean }>;

/* Old pages keep their own ground and type inside .legacy-page until their new versions land. */
function Legacy({ Page }: { Page: ComponentType }) {
  return (
    <div className="legacy-page">
      <Page />
    </div>
  );
}

/* Every route inside the shell (bare routes without it). pages maps a page name to its component:
   lazy on the client (App.tsx), eager on the server (entry-server.tsx). Meta, the default head tags, renders
   first so every page's own Helmet tags replace its defaults. */
export default function SiteRoutes({ pages }: { pages: PageTable }) {
  const element = (name: string) => {
    const p = pages[name];
    if (!p) return null;
    return p.legacy ? <Legacy Page={p.Page} /> : <p.Page />;
  };
  const shelled = ROUTES.filter((r) => !r.bare);
  const bare = ROUTES.filter((r) => r.bare);
  return (
    <>
      <Meta />
      <Routes>
        {bare.map((r) => (
          <Route key={r.path} path={r.path} element={<Suspense fallback={null}>{element(r.page)}</Suspense>} />
        ))}
        <Route
          element={
            <Layout>
              <Suspense fallback={<div style={{ minHeight: '100vh' }} />}>
                <Outlet />
              </Suspense>
            </Layout>
          }
        >
          {shelled.map((r) => (
            <Route key={r.path} path={r.path} element={element(r.page)} />
          ))}
        </Route>
      </Routes>
    </>
  );
}

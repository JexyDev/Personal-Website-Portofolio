import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router';
import { ThemeProvider } from 'next-themes';
import { router } from './app/routes.tsx';
import './styles/index.css';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error('Root element #root not found in index.html.');
}

createRoot(rootElement).render(
  <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
    <RouterProvider router={router} />
  </ThemeProvider>,
);

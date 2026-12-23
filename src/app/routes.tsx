import { createBrowserRouter } from 'react-router';
import Root from './pages/Root.tsx';
import HomePage from './pages/HomePage.tsx';
import ExperiencePage from './pages/ExperiencePage.tsx';
import ProjectsPage from './pages/ProjectsPage.tsx';
import CertificatesPage from './pages/CertificatesPage.tsx';
import AboutPage from './pages/AboutPage.tsx';
import ContactPage from './pages/ContactPage.tsx';
import NotFoundPage from './pages/NotFoundPage.tsx';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: HomePage },
      { path: 'experience', Component: ExperiencePage },
      { path: 'projects', Component: ProjectsPage },
      { path: 'certificates', Component: CertificatesPage },
      { path: 'about', Component: AboutPage },
      { path: 'contact', Component: ContactPage },
      { path: '*', Component: NotFoundPage },
    ],
  },
]);

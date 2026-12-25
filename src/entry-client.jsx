import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import { matchRoute } from './routes.js';
import './styles/index.css';

const root = document.getElementById('root');
const app = <App route={matchRoute(window.location.pathname)} />;

// The built pages already contain their HTML. "npm run dev" starts from an empty page.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);

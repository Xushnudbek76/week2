import { createRoot } from 'react-dom/client';
import PortfolioProjects from './components/PortfolioProjects.jsx';
import PortfolioBrief from './components/PortfolioBrief.jsx';

const projectsRoot = document.getElementById('portfolio-projects-root');
if (projectsRoot) createRoot(projectsRoot).render(<PortfolioProjects />);

const contactRoot = document.getElementById('portfolio-contact-root');
if (contactRoot) createRoot(contactRoot).render(<PortfolioBrief />);

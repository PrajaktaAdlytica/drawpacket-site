import { SiteNav, SiteFooter } from "./pages/SiteChrome";
import { Team } from "./pages/Team";
import App from './App';
import DetailPage from './pages/DetailPage';
import { pages, normalizePath } from './pages/catalog';
export default function Router({path='/'}){const route=normalizePath(path);return route==='/'?<App/>:route==='/team'?<><SiteNav/><main id="main-content"><Team standalone/></main><SiteFooter/></>:<DetailPage page={pages[route]||pages['/404']} path={route}/>;}

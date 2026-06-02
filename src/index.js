
import ReactDOM from 'react-dom/client';
import './index.css';

import App_page from './proj02_localstorage/App_page';
import { BrowserRouter } from 'react-router-dom';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render (
  <BrowserRouter>
    <App_page></App_page>
  </BrowserRouter>
)
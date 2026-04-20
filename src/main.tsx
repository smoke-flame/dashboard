import { createRoot } from 'react-dom/client'
import { ToastContainer } from 'react-toastify';
import '@shared/styles/index.css'
import { store } from './store/store.ts';
import { Provider } from 'react-redux';
import Navigation from "./router/Navigation.tsx";
import { BrowserRouter } from 'react-router-dom';

createRoot(document.getElementById('root')!).render(
    <Provider store={store}>
        <BrowserRouter>
            <Navigation />
            <ToastContainer />
        </BrowserRouter>
    </Provider>,
)

import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from './store/index';
import { createTestPresentation } from './data';
import { setPresentation } from './store/slices/presentationSlice';
import { App } from './components/App';


const initialData = createTestPresentation();
store.dispatch(setPresentation(initialData));

const rootElement = document.getElementById('root');
if (!rootElement) throw new Error("Root element not found");
const root = createRoot(rootElement);

root.render(
  <Provider store={store}>
    <App />
  </Provider>
);
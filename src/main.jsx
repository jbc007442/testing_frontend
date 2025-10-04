import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux'; // Import Provider from react-redux
import { PersistGate } from 'redux-persist/integration/react'; // Import PersistGate from redux-persist
import './index.css';
import App from './App.jsx';
import { store, persistor } from './redux/store'; // Make sure to import your store and persistor correctly

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <PersistGate persistor={persistor} loading={null}>
      <StrictMode>
        <App />
      </StrictMode>
    </PersistGate>
  </Provider>
);

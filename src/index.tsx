import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './components/app';
import { checkAuth } from './store/slices/user-slice';
import { store } from './store';
import { Provider } from 'react-redux';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

store.dispatch(checkAuth());

root.render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);

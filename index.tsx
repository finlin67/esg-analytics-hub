import React from 'react';
import ReactDOM from 'react-dom/client';
import EsgAnalyticsHub from './EsgAnalyticsHub';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <EsgAnalyticsHub />
  </React.StrictMode>
);
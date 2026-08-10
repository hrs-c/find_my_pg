// App Root Component

import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { PGProvider } from './context/PGContext';
import AppRoutes from './routes/AppRoutes';

function App() {
  return (
    <Router>
      <AuthProvider>
        <PGProvider>
          <AppRoutes />
        </PGProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;

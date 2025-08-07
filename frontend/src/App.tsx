import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import { MainLayout } from '../src/components/pageComponents/MainLayout';
import LandingPage from './pages/LandingPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<MainLayout />}>
          <Route index element={<LandingPage />} />

          {/* Fallback Route for 404 Not Found */}
          <Route path='*' element={<div>404 - Page Not Found</div>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;

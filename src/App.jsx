import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import MemberDetails from './pages/MemberDetails';
import TeamManagement from './pages/TeamManagement';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<MemberDetails />} />
          <Route path="team" element={<TeamManagement />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

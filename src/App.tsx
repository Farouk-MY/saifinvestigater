import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Accueil from './pages/Accueil';
import Joueurs from './pages/Joueurs';
import Confirmation from './pages/Confirmation';
import Timer from './pages/Timer';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/timer" element={<Timer />} />
        <Route path="/joueurs" element={<Joueurs />} />
        <Route path="/confirmation" element={<Confirmation />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

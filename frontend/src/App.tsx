import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import BibliotecaPage from "./pages/BibliotecaPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/biblioteca" element={<BibliotecaPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;


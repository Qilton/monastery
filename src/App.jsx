import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import MonasteryDetails from "./pages/MonasteryDetails";
import ArchivePage from "./pages/ArchivePage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/monastery/:id" element={<MonasteryDetails />} />
        <Route path="/archive" element={<ArchivePage />} />
        <Route path="/archive/:id" element={<ArchivePage />} />
      </Routes>
    </Router>
  );
}

export default App;

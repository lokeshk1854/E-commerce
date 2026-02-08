import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import Fetch from "./Fetch";

function App() {
  return (
    
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Fetch />} />
      </Routes>
    
  );
}

export default App;

import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Home } from "@/app/pages/Home";
import { HeroDetail } from "@/app/pages/HeroDetail";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/hero/:id" element={<HeroDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

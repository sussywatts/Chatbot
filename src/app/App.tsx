import { BrowserRouter, Routes, Route } from "react-router";
import { ChatInterface } from "./components/ChatInterface";
import { GuidelinesViewer } from "./components/GuidelinesViewer";

export default function App() {
  return (
    <BrowserRouter>
      <div className="size-full">
        <Routes>
          <Route path="/" element={<ChatInterface />} />
          <Route path="/guidelines" element={<GuidelinesViewer />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
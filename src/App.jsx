import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Help from "./pages/Help";
import ClockPage from "./pages/ClockPage";
import Tasks from "./pages/Tasks";
import Form from "./pages/Form";
import Form2 from "./pages/Form2";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/help" element={<Help />} />
        <Route path="/clock" element={<ClockPage />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/form" element={<Form />} />
        <Route path="/form2" element={<Form2 />} />
      </Routes>
    </Router>
  );
}

export default App;

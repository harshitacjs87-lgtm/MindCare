import Register from './components/Register';
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from './components/Home';
import Login from './components/Login';
import Dashboard from './components/DashBoard';
import Affirmation from './components/WellnessPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />}/>
        <Route path="/dashboard" element={<Dashboard/>}/>
        <Route path="/affirmation" element={<Affirmation/>}/>
      </Routes>
    </Router>
  );
}

export default App;

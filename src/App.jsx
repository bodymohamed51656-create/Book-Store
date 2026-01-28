
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Login from './Pages/Login'; 
import Signup from './Pages/Signup';
import Home from './Pages/Home';

export default function App() {
  return (

    <BrowserRouter>
      <Routes>
      
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/Home" element={<Home />} />
        
       
        <Route path="/" element={<Home />} />
      </Routes>
      
      
    </BrowserRouter>
  );
}
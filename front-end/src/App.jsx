import Login from './components/user/Login'
import './App.css'
import Navbar from './components/user/Navbar'
import Home from './components/user/Home'
import Subject from './components/user/Subject'
import Cour from './components/user/Cour'
import Quiz from './components/user/Quiz'
import Plan from './components/user/Plan'
import Admin from "./components/admin/Admin";
import ProtectedRoute from "./components/user/ProtectedRoute"

import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Navbar/>
      <Routes>
        {/* صفحات مفتوحة للناس الكل */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login/>} />

        {/* صفحات محمية: لازم Login باش تدخللها */}
        <Route path="/subject" element={<ProtectedRoute><Subject /></ProtectedRoute>} />
        <Route path="/plan/:id" element={<ProtectedRoute><Plan/></ProtectedRoute>}/>
        <Route path="/cour" element={<ProtectedRoute><Cour/></ProtectedRoute>}/>
        <Route path="/quiz" element={<ProtectedRoute><Quiz/></ProtectedRoute>}/>

        {/* صفحة الـ Admin محمية أيضاً */}
        <Route path="/admin/*" element={<ProtectedRoute><Admin /></ProtectedRoute>}/>
      </Routes>
    </BrowserRouter>
  )
}
export default App;
import './App.css'
import {BrowserRouter as Router,Route,Routes} from "react-router-dom"
import Home from './components/Home'
import Authors from './components/Authors'
import MostLiked from './components/MostLiked'
import Navbar from './components/Navbar'
import AuthorProfile from './components/Pages/AuthorProfile'
import MostCommented from './components/MostCommented'
function App() {
  

  return (
    <>
      <div>

       <Router>
        <Navbar/>
        <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/author" element={<Authors/>}/>
        <Route path="/most-liked" element={<MostLiked/>}/>
        <Route path="/author/:id" element={<AuthorProfile/>}/>
        <Route path="/most-comment" element={<MostCommented/>}/>
        </Routes>
       </Router>
       
      </div>
      
    </>
  )
}

export default App

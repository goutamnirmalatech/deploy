import logo from './logo.svg';
import './App.css';
import {BrowserRouter, Routes, Route, Link} from 'react-router-dom';
import Home from './Home';
// import About from './About';
// import Contact from './Contact';
import Login from './Login';
import Signin from './Signin';
function App() {
  return (
   <div className='App'>
    <BrowserRouter>
    <Link to = "/login"></Link>
      <Link to = "/signin"></Link>
     <Link to= "/Home">Home /</Link> 
     {/* <Link to= "/About">About</Link>
      <Link to= "/Contact">Contact</Link>  */}
    <Routes>
      <Route path ="/login" element={<Login/>}></Route>
      <Route path ="/signin" element={<Signin/>}></Route>
      <Route path='/Home' element={<Home/>}></Route>
      {/* //  <Route path='/About' element={<About/>}/> */}
      {/* //  <Route path='/Contact' element={<Contact/>}/>  */}
    
    </Routes>
    
    </BrowserRouter>
    
   </div>
  );
}

export default App;

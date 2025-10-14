import React from 'react';
import{Routes,Route} from 'react-router-dom'
import Home from './pages/Home'
import Collection from './pages/Collection'
import About from './pages/About'
import Contact from './pages/Contact'
import Product from './pages/Product'
import Cart from './pages/Cart'
import Login from './pages/Login'
import Placeorder from './pages/Placeorder'
import Orders from './pages/Orders'
import Navbar from './component/Navbar';
import Footer from './component/Footer';
import SearchBars from './component/SearchBars'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


const App = () => {
  return (
    <div className='px-4 sm:px-[5vw] md:px-[7vw] lg:px-[9vw]'>
      <ToastContainer />
      <Navbar />
      <SearchBars />
      <Routes>
        <Route path='/' Component={Home}/>
        <Route path='/Collection' Component={Collection}/>
        <Route path='/About' Component={About}/>
        <Route path='/Contact' Component={Contact}/>
        <Route path='/Product/:productId' Component={Product}/>
        <Route path='/Cart' Component={Cart}/>
        <Route path='/Login' Component={Login}/>
        <Route path='/Placeorder' Component={Placeorder}/>
        <Route path='/Orders' Component={Orders}/>
      </Routes>
      <Footer />
    </div>
  );
};

export default App;
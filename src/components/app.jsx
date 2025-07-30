import { Component } from "react";
import Navbar from "./components/navbar";
import Header from "./components/header";
import Body from './components/body';
import Footer from './components/footer';
import './css/navbar.css';
import './css/input.css';



class App extends Component {
    render() { 
        return ( 
        <>
          <Navbar/>
          <Body/>
          <Header/>
          <Footer/>
        </>
     );
    }
}
 
export default App;
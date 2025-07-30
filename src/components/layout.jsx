import { Component } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './navbar';
import Header from './header'
import Footer from './footer';

class Layout extends Component {
    state = {  } 
    render() { 
        return (
        <>
        <Navbar />
        <Header />
        <Outlet />
        <Footer />
        </>
        );
    }
}
 
export default Layout;
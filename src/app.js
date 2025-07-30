import { Component } from 'react';
import {Route, Routes } from 'react-router-dom';
import Layout from './components/layout';
import Header from './components/header';
import Body from './components/body';
import Branches from './components/branches';

class App extends Component {
  state = {  } 
  render() { 
    return (
      <Routes>
        <Route path='/' element={<Layout />}>
          <Route path="/" element={<Body />} />
          <Route path='/' element={<Header />} /> 
          <Route path="Branches" element={<Branches />} />
        </Route>
      </Routes>
    );
  }
}
 
export default App;

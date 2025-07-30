import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/header';
import Body from './components/body';
import Branches from './components/branches';
import { useState } from 'react';

export default function App() {
  const [headerContent, setHeaderContent] = useState("How can we help?");

  return (
    <Routes>
        <Header content={headerContent} />
        <Route path="/" element={<Body setHeaderContent={setHeaderContent} />} />
        <Route path="/branches" element={<Branches setHeaderContent={setHeaderContent} />} />
      </Routes>
  );
}

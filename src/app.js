import { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Layout from './components/layout';
import Body from './components/body';
import Branches from './components/branches';
import Account from "./components/account";
import Teams from "./components/teams";
import Billing from "./components/billing";
import Auth from "./components/auth";
import Support from "./components/support";
import Request from "./components/request";
import SignIn from './components/signin';

function App() {
  const location = useLocation(); // get current route
  const [showSearch, setShowSearch] = useState(true); // control search bar visibility

  useEffect(() => {
    // show search only on home page
    if (location.pathname === "/") {
      setShowSearch(true);
    } else {
      setShowSearch(false);
    }
  }, [location.pathname]);

  return (
    <Routes>
      {/* Main layout routes */}
      <Route path='/' element={<Layout showSearch={showSearch} />}>
        <Route index element={<Body setShowSearch={setShowSearch} />} />
        <Route path="branches" element={<Branches />} />
        <Route path="account" element={<Account />} />
        <Route path="teams" element={<Teams />} />
        <Route path="billing" element={<Billing />} />
        <Route path="auth" element={<Auth />} />
        <Route path="support" element={<Support />} />
        <Route path="request" element={<Request />} />
      </Route>

      {/* Sign in route (outside Layout) */}
      <Route path='/SignIn' element={<SignIn />} />
    </Routes>
  );
}

export default App;

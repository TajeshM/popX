import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
} from 'react-router-dom';
import './App.css';
import LandingScreen from './components/LandingScreen';
import LoginScreen from './components/LoginScreen';
import SignIn from './components/SignIn';
import Profile from './components/Profile';

const FadeWrapper = ({ children }) => {
  const location = useLocation();
  return (
    <div key={location.pathname} className="fade">
      {children}
    </div>
  );
};

const App = () => (
  <div id="app">
    <Router>
      <FadeWrapper>
        <Routes>
          <Route path="/" element={<LandingScreen />} />
          <Route path="/login" element={<LoginScreen />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </FadeWrapper>
    </Router>
  </div>
);

export default App;

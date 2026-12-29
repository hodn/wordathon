import React from 'react';
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

import theme from './theme';
import GameRoom from './views/GameRoom';
import LandingPage from './views/LandingPage';
import JoinPage from './views/JoinPage';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          <Route path="/join/:roomID" element={<JoinPage />} />
          <Route path="/" element={<LandingPage />} />
          <Route path="/game" element={<GameRoom />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;

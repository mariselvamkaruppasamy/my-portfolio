import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import { CssBaseline } from "@mui/material";

// Import your custom theme (now using default import)
import theme from "./theme/theme";

// Import your layout and pages
import { PortfolioLayout } from "./pages/PortfolioLayout";
import Home from './pages/Home';
import About from "./pages/About";
import Service from "./pages/Service";
import Contact from "./pages/Contact";
import Resume from "./pages/Resume";
import Projects from "./pages/Projects";

function App() {
  return (
    // The ThemeProvider applies the custom dark theme to your entire application.
    <ThemeProvider theme={theme}>
      {/* CssBaseline resets default browser styles for consistency. */}
      <CssBaseline />
      <Router>
        <Routes>
          {/* 
            This parent route uses the PortfolioLayout component. 
            All nested routes (Home, About) will be rendered inside this layout.
          */}
          <Route path="/" element={<PortfolioLayout />}>
            {/* The 'index' route renders at the parent's path ("/") */}
            <Route index element={<Home />} />

            {/* The 'about' route renders at "/about" */}
            <Route path="/about" element={<About />} />
            <Route path="/service" element={<Service />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/projects" element={<Projects />} />
            {/* You can add more pages here, like <Route path="/contact" element={<Contact />} /> */}
          </Route>
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
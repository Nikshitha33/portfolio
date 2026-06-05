import { useEffect } from "react";
import { Switch, Route } from "wouter";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Timeline from "./components/Timeline";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AdminDashboard from "./components/AdminDashboard";
import { PortfolioProvider, usePortfolio } from "./context/PortfolioContext";

function MainAppContent() {
  const { loading } = usePortfolio();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#07090e] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
          <p className="text-gray-500 text-xs font-mono tracking-wider">LOADING PORTFOLIO...</p>
        </div>
      </div>
    );
  }

  return (
    <Switch>
      <Route path="/admin">
        <AdminDashboard />
      </Route>
      <Route path="/">
        <div className="min-h-screen bg-background text-foreground overflow-x-hidden selection:bg-primary/30">
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Timeline />
            <Achievements />
            <Contact />
          </main>
          <Footer />
        </div>
      </Route>
    </Switch>
  );
}

function App() {
  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  return (
    <PortfolioProvider>
      <MainAppContent />
    </PortfolioProvider>
  );
}

export default App;

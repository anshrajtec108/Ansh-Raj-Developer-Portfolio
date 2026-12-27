import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "next-themes";
import { PortfolioProvider } from "@/contexts/PortfolioContext";
import { MotionConfig } from "framer-motion";
import { useLayoutEffect } from "react";

import Home from "@/pages/Home";
import ProjectDetail from "@/pages/ProjectDetail";
import ProofDetail from "@/pages/ProofDetail";
import NoteDetail from "@/pages/NoteDetail";
import CertificationDetail from "@/pages/CertificationDetail";
import NotFound from "@/pages/not-found";

function Router() {
  const [location] = useLocation();

  useLayoutEffect(() => {
    const anchor = window.location.hash.slice(1);
    if (anchor) {
      const target = document.getElementById(decodeURIComponent(anchor));
      if (target) {
        const scrollMarginTop = Number.parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.scrollY - scrollMarginTop,
          left: 0,
          behavior: "instant",
        });
      }
      return;
    }

    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location]);

  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/projects/:slug" component={ProjectDetail} />
      <Route path="/proofs/:slug" component={ProofDetail} />
      <Route path="/notes/:slug" component={NoteDetail} />
      <Route path="/certifications/:slug" component={CertificationDetail} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
      <PortfolioProvider>
        <TooltipProvider>
          <MotionConfig reducedMotion="user">
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
              <Router />
            </WouterRouter>
            <Toaster />
          </MotionConfig>
        </TooltipProvider>
      </PortfolioProvider>
    </ThemeProvider>
  );
}

export default App;
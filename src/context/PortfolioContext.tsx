import React, { createContext, useContext, useState, useEffect } from "react";

export interface PortfolioData {
  hero: {
    greeting: string;
    title: string;
    subtitle: string;
    resumeUrl: string;
  };
  about: {
    title: string;
    paragraphs: string[];
    interests: string[];
  };
  skillGroups: {
    title: string;
    skills: string[];
  }[];
  projects: {
    id: number;
    title: string;
    description: string;
    category: string;
    tags: string[];
    gradient: string;
    codeUrl: string;
    demoUrl: string;
  }[];
  timeline: {
    title: string;
    period: string;
    description: string;
    icon: string;
  }[];
  achievements: {
    id: number;
    value: number;
    suffix: string;
    label: string;
    description: string;
    color: string;
    icon: string;
  }[];
  contact: {
    email: string;
    linkedin: string;
    github: string;
    resumeUrl: string;
  };
}

interface PortfolioContextProps {
  data: PortfolioData | null;
  loading: boolean;
  updateData: (newData: PortfolioData) => void;
  refreshData: () => Promise<void>;
}

const PortfolioContext = createContext<PortfolioContextProps | null>(null);

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<PortfolioData | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshData = async () => {
    try {
      const res = await fetch("/portfolio.json?t=" + Date.now());
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } catch (e) {
      console.error("Failed to load portfolio data:", e);
    } finally {
      setLoading(false);
    }
  };

  const updateData = (newData: PortfolioData) => {
    setData(newData);
  };

  useEffect(() => {
    refreshData();
  }, []);

  return (
    <PortfolioContext.Provider value={{ data, loading, updateData, refreshData }}>
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error("usePortfolio must be used within a PortfolioProvider");
  }
  return context;
}

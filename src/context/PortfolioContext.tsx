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
  saveData: (newData: PortfolioData) => void;
  refreshData: () => Promise<void>;
}

const LS_KEY = "portfolio_custom_data";
const PortfolioContext = createContext<PortfolioContextProps | null>(null);

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<PortfolioData | null>(null);
  const [loading, setLoading] = useState(true);

  const refreshData = async () => {
    try {
      // Import the JSON directly as a Vite module — no public/ server fetch needed
      const baseJson = (await import("../data/portfolio.json")) as unknown as PortfolioData;

      // Layer any admin-saved overrides from localStorage on top
      const saved = localStorage.getItem(LS_KEY);
      if (saved) {
        try {
          const parsed = JSON.parse(saved) as PortfolioData;
          setData(parsed);
        } catch {
          setData(baseJson);
        }
      } else {
        setData(baseJson);
      }
    } catch (e) {
      console.error("Failed to load portfolio data:", e);
    } finally {
      setLoading(false);
    }
  };

  /** Update in-memory state only (not persisted) */
  const updateData = (newData: PortfolioData) => {
    setData(newData);
  };

  /** Persist to localStorage so admin changes survive page reloads */
  const saveData = (newData: PortfolioData) => {
    localStorage.setItem(LS_KEY, JSON.stringify(newData));
    setData(newData);
  };

  useEffect(() => {
    refreshData();
  }, []);

  return (
    <PortfolioContext.Provider value={{ data, loading, updateData, saveData, refreshData }}>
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

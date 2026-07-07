import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { 
  Save, LogOut, ArrowLeft, Plus, Trash2, ShieldAlert,
  User, Briefcase, Award, ListStart, Smartphone, CheckCircle2, AlertTriangle, FileJson, X
} from "lucide-react";
import { usePortfolio } from "../context/PortfolioContext";

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem("portfolio_admin_auth") === "admin123";
  });
  const [activeTab, setActiveTab] = useState("hero-about");
  const [loginError, setLoginError] = useState("");
  const [saveStatus, setSaveStatus] = useState<{ type: "success" | "error" | null; message: string }>({ type: null, message: "" });
  const [isSaving, setIsSaving] = useState(false);
  const [dataLoaded, setDataLoaded] = useState(false);

  // Load editable data state from global context
  const { data: contextData, updateData, saveData } = usePortfolio();
  const [data, setData] = useState(() => {
    return contextData || {
      hero: { greeting: "", title: "", subtitle: "", resumeUrl: "#" },
      about: { title: "", paragraphs: [], interests: [] },
      skillGroups: [],
      projects: [],
      timeline: [],
      achievements: [],
      contact: { email: "", github: "", linkedin: "", resumeUrl: "#" }
    };
  });

  // Sync local state when context data finishes loading asynchronously
  useEffect(() => {
    if (contextData && !dataLoaded) {
      setData(contextData);
      setDataLoaded(true);
    }
  }, [contextData, dataLoaded]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "admin123") {
      localStorage.setItem("portfolio_admin_auth", password);
      setIsLoggedIn(true);
      setLoginError("");
    } else {
      setLoginError("Invalid password. Try again.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("portfolio_admin_auth");
    setIsLoggedIn(false);
    setPassword("");
  };

  const handleSave = async () => {
    setIsSaving(true);
    setSaveStatus({ type: null, message: "" });
    try {
      // Save to localStorage — works without a backend server
      saveData(data);
      setSaveStatus({ type: "success", message: "Portfolio saved! Changes are live on the site and will persist after refresh." });
    } catch (err: any) {
      setSaveStatus({ 
        type: "error", 
        message: err.message || "Failed to save changes."
      });
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = () => {
    if (window.confirm("Reset ALL portfolio data to the original defaults? This cannot be undone.")) {
      localStorage.removeItem("portfolio_custom_data");
      window.location.reload();
    }
  };

  const downloadJson = () => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(data, null, 2)
    )}`;
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", jsonString);
    downloadAnchor.setAttribute("download", "portfolio.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Helper functions for updating state nested fields
  const updateHero = (field: string, value: string) => {
    setData({
      ...data,
      hero: { ...data.hero, [field]: value }
    });
  };

  const updateAbout = (field: string, value: any) => {
    setData({
      ...data,
      about: { ...data.about, [field]: value }
    });
  };

  const updateContact = (field: string, value: string) => {
    setData({
      ...data,
      contact: { ...data.contact, [field]: value }
    });
  };

  // Projects handlers
  const updateProject = (index: number, field: string, value: any) => {
    const updatedProjects = [...data.projects];
    updatedProjects[index] = { ...updatedProjects[index], [field]: value };
    setData({ ...data, projects: updatedProjects });
  };

  const deleteProject = (index: number) => {
    const updatedProjects = data.projects.filter((_, i) => i !== index);
    setData({ ...data, projects: updatedProjects });
  };

  const addProject = () => {
    const newProj = {
      id: Date.now(),
      title: "New Project Title",
      description: "Short description of the project you built.",
      category: "AI/ML",
      tags: ["Python", "FastAPI"],
      gradient: "from-blue-600/20 to-purple-600/20",
      codeUrl: "#",
      demoUrl: "#"
    };
    setData({ ...data, projects: [...data.projects, newProj] });
  };

  // Skill Group Handlers
  const updateSkillGroupName = (groupIndex: number, newTitle: string) => {
    const updatedGroups = [...data.skillGroups];
    updatedGroups[groupIndex] = { ...updatedGroups[groupIndex], title: newTitle };
    setData({ ...data, skillGroups: updatedGroups });
  };

  const updateSkillInGroup = (groupIndex: number, skillIndex: number, newSkillName: string) => {
    const updatedGroups = [...data.skillGroups];
    const skills = [...updatedGroups[groupIndex].skills];
    skills[skillIndex] = newSkillName;
    updatedGroups[groupIndex] = { ...updatedGroups[groupIndex], skills };
    setData({ ...data, skillGroups: updatedGroups });
  };

  const addSkillToGroup = (groupIndex: number) => {
    const updatedGroups = [...data.skillGroups];
    updatedGroups[groupIndex] = {
      ...updatedGroups[groupIndex],
      skills: [...updatedGroups[groupIndex].skills, "New Skill"]
    };
    setData({ ...data, skillGroups: updatedGroups });
  };

  const deleteSkillFromGroup = (groupIndex: number, skillIndex: number) => {
    const updatedGroups = [...data.skillGroups];
    const skills = updatedGroups[groupIndex].skills.filter((_, i) => i !== skillIndex);
    updatedGroups[groupIndex] = { ...updatedGroups[groupIndex], skills };
    setData({ ...data, skillGroups: updatedGroups });
  };

  // Timeline handlers
  const updateMilestone = (index: number, field: string, value: string) => {
    const updatedTimeline = [...data.timeline];
    updatedTimeline[index] = { ...updatedTimeline[index], [field]: value };
    setData({ ...data, timeline: updatedTimeline });
  };

  const deleteMilestone = (index: number) => {
    const updatedTimeline = data.timeline.filter((_, i) => i !== index);
    setData({ ...data, timeline: updatedTimeline });
  };

  const addMilestone = () => {
    const newMilestone = {
      title: "New Milestone",
      period: "2026 - Present",
      description: "Description of what you learned or achieved.",
      icon: "Code"
    };
    setData({ ...data, timeline: [...data.timeline, newMilestone] });
  };

  // Achievements handlers
  const updateAchievement = (index: number, field: string, value: any) => {
    const updatedAchievements = [...data.achievements];
    updatedAchievements[index] = { ...updatedAchievements[index], [field]: value };
    setData({ ...data, achievements: updatedAchievements });
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#090b10] px-4">
        {/* Background Gradients */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px]" />
          <div className="absolute bottom-10 left-10 w-80 h-80 bg-secondary/15 rounded-full blur-[100px]" />
        </div>

        <div className="relative w-full max-w-md glass-card rounded-3xl p-8 border border-white/10 shadow-2xl relative z-10">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-primary/20 border border-primary/40 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <ShieldAlert className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-3xl font-heading font-bold text-white mb-2">Admin Portal</h1>
            <p className="text-gray-400 text-sm">Enter password to modify the portfolio settings.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-xs font-mono uppercase tracking-wider text-gray-400 mb-2">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-600 focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all font-mono"
              />
              {loginError && (
                <div className="text-red-400 text-xs mt-2 flex items-center gap-1.5 font-medium">
                  <AlertTriangle size={14} />
                  {loginError}
                </div>
              )}
            </div>

            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => setLocation("/")}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 text-sm font-medium transition-all"
              >
                <ArrowLeft size={16} /> Back
              </button>
              <button
                type="submit"
                className="flex-1 py-3 rounded-xl bg-primary hover:bg-primary/95 text-primary-foreground text-sm font-semibold transition-all shadow-[0_0_20px_rgba(6,182,212,0.3)]"
              >
                Access Portal
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#07090e] text-gray-200 font-sans">
      {/* Top Header Bar */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090b11]/80 backdrop-blur-md px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="px-3 py-1 rounded-md bg-primary/20 border border-primary/30 text-primary text-xs font-mono font-bold tracking-wider uppercase">
            Admin Mode
          </span>
          <h1 className="text-xl font-bold text-white hidden sm:block">Portfolio Console</h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setLocation("/")}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-white text-sm font-medium transition-all"
          >
            <ArrowLeft size={16} /> View Site
          </button>
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-2 px-5 py-2 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-semibold transition-all disabled:opacity-50 shadow-[0_0_15px_rgba(6,182,212,0.25)]"
          >
            <Save size={16} /> {isSaving ? "Saving..." : "Save Changes"}
          </button>
          <button
            onClick={handleLogout}
            className="w-9 h-9 rounded-lg flex items-center justify-center bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-all"
            title="Logout"
          >
            <LogOut size={16} />
          </button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Navigation Sidebar */}
        <aside className="lg:col-span-3 space-y-2">
          {[
            { id: "hero-about", label: "Hero & About", icon: User },
            { id: "projects", label: "Projects", icon: Briefcase },
            { id: "skills", label: "Skills Stack", icon: ListStart },
            { id: "timeline-achieve", label: "Timeline & Stats", icon: Award },
            { id: "contact", label: "Contact Details", icon: Smartphone },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-primary/20 border border-primary/30 text-white shadow-inner"
                  : "bg-white/[0.02] border border-white/[0.04] text-gray-400 hover:text-white hover:bg-white/[0.05]"
              }`}
            >
              <tab.icon size={18} className={activeTab === tab.id ? "text-primary" : "text-gray-500"} />
              {tab.label}
            </button>
          ))}

          {/* Backup / Download + Reset buttons */}
          <div className="pt-6 space-y-2">
            <button
              onClick={downloadJson}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-white/[0.03] border border-white/10 hover:bg-white/[0.06] hover:border-white/20 text-gray-300 text-xs font-mono transition-all"
            >
              <FileJson size={14} /> Download backup JSON
            </button>
            <button
              onClick={handleReset}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-red-500/5 border border-red-500/20 hover:bg-red-500/10 text-red-400 text-xs font-mono transition-all"
            >
              Reset to Defaults
            </button>
          </div>
        </aside>

        {/* Right Content Editor Panel */}
        <main className="lg:col-span-9 space-y-6">
          {/* Notification Toasts */}
          {saveStatus.type && (
            <div className={`p-4 rounded-xl flex items-start gap-3 border ${
              saveStatus.type === "success" 
                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" 
                : "bg-red-500/10 border-red-500/30 text-red-400"
            }`}>
              {saveStatus.type === "success" ? <CheckCircle2 size={20} className="flex-shrink-0" /> : <AlertTriangle size={20} className="flex-shrink-0" />}
              <div>
                <p className="text-sm font-medium">{saveStatus.message}</p>
              </div>
            </div>
          )}

          {/* EDIT SECTIONS */}
          {activeTab === "hero-about" && (
            <div className="glass-card rounded-2xl p-6 border border-white/10 space-y-8">
              <h2 className="text-xl font-bold text-white mb-6">Hero & About Configurations</h2>
              
              <div className="space-y-4">
                <h3 className="text-sm font-mono text-primary uppercase tracking-wider">Hero Banner</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-gray-400 mb-1.5">Hero Greeting</label>
                    <input
                      type="text"
                      value={data.hero.greeting}
                      onChange={(e) => updateHero("greeting", e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary/50 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 mb-1.5">Resume PDF URL</label>
                    <input
                      type="text"
                      value={data.hero.resumeUrl}
                      onChange={(e) => updateHero("resumeUrl", e.target.value)}
                      className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary/50 text-sm font-mono"
                    />
                  </div>
                </div>
                {/* Resume File Upload */}
                <div className="p-4 rounded-xl bg-primary/5 border border-primary/20">
                  <label className="block text-xs font-mono text-primary uppercase tracking-wider mb-2">Upload Resume PDF</label>
                  <p className="text-xs text-gray-400 mb-3">Upload your resume PDF file. It will be stored in the browser and linked to the Download Resume button.</p>
                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const reader = new FileReader();
                      reader.onload = (ev) => {
                        const dataUrl = ev.target?.result as string;
                        updateHero("resumeUrl", dataUrl);
                        setData(prev => ({
                          ...prev!,
                          hero: { ...prev!.hero, resumeUrl: dataUrl },
                          contact: { ...prev!.contact, resumeUrl: dataUrl }
                        }));
                      };
                      reader.readAsDataURL(file);
                    }}
                    className="block w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-primary/20 file:text-primary hover:file:bg-primary/30 cursor-pointer"
                  />
                  {data.hero.resumeUrl && data.hero.resumeUrl.startsWith("data:") && (
                    <p className="text-xs text-emerald-400 mt-2 flex items-center gap-1.5">
                      <CheckCircle2 size={12} /> Resume uploaded successfully — click Save Changes to activate.
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5">Main Title Highlight</label>
                  <input
                    type="text"
                    value={data.hero.title}
                    onChange={(e) => updateHero("title", e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary/50 text-sm"
                  />
                  <span className="text-[11px] text-gray-500 mt-1 block">Tip: Including the word "Intelligent" will render it in a gradient color on the homepage.</span>
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5">Subheadings / Roles</label>
                  <input
                    type="text"
                    value={data.hero.subtitle}
                    onChange={(e) => updateHero("subtitle", e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary/50 text-sm"
                  />
                </div>
              </div>

              <hr className="border-white/10" />

              <div className="space-y-4">
                <h3 className="text-sm font-mono text-primary uppercase tracking-wider">About Bio</h3>
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5">About Section Title</label>
                  <input
                    type="text"
                    value={data.about.title}
                    onChange={(e) => updateAbout("title", e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary/50 text-sm"
                  />
                </div>

                <div className="space-y-3">
                  <label className="block text-xs text-gray-400">Bio Paragraphs</label>
                  {data.about.paragraphs.map((p, idx) => (
                    <div key={idx} className="flex gap-2">
                      <textarea
                        value={p}
                        rows={3}
                        onChange={(e) => {
                          const updatedParagraphs = [...data.about.paragraphs];
                          updatedParagraphs[idx] = e.target.value;
                          updateAbout("paragraphs", updatedParagraphs);
                        }}
                        className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary/50 text-sm resize-none"
                      />
                      <button
                        onClick={() => {
                          const updatedParagraphs = data.about.paragraphs.filter((_, i) => i !== idx);
                          updateAbout("paragraphs", updatedParagraphs);
                        }}
                        className="p-2 self-start rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 transition-all"
                        title="Delete paragraph"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={() => updateAbout("paragraphs", [...data.about.paragraphs, ""])}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white border border-white/10 text-xs transition-all"
                  >
                    <Plus size={14} /> Add Paragraph
                  </button>
                </div>

                <div>
                  <label className="block text-xs text-gray-400 mb-1.5">Interests tags (comma separated)</label>
                  <input
                    type="text"
                    value={data.about.interests.join(", ")}
                    onChange={(e) => {
                      const list = e.target.value.split(",").map(i => i.trim()).filter(Boolean);
                      updateAbout("interests", list);
                    }}
                    className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary/50 text-sm"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === "projects" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-white">Project Work Showcase</h2>
                <button
                  onClick={addProject}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground text-xs font-semibold transition-all"
                >
                  <Plus size={16} /> Add Project
                </button>
              </div>

              {data.projects.map((project, idx) => (
                <div key={project.id || idx} className="glass-card rounded-2xl p-6 border border-white/10 relative group">
                  <div className="absolute top-6 right-6 flex items-center gap-2">
                    <button
                      onClick={() => deleteProject(idx)}
                      className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    <div className="md:col-span-8 space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs text-gray-400 mb-1">Project Name</label>
                          <input
                            type="text"
                            value={project.title}
                            onChange={(e) => updateProject(idx, "title", e.target.value)}
                            className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary/50 text-sm font-semibold"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-400 mb-1">Category (e.g. AI/ML, Full Stack)</label>
                          <input
                            type="text"
                            value={project.category}
                            onChange={(e) => updateProject(idx, "category", e.target.value)}
                            className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary/50 text-sm"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs text-gray-400 mb-1">Description</label>
                        <textarea
                          value={project.description}
                          rows={3}
                          onChange={(e) => updateProject(idx, "description", e.target.value)}
                          className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary/50 text-sm resize-none"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs text-gray-400 mb-1">Code URL (GitHub)</label>
                          <input
                            type="text"
                            value={project.codeUrl}
                            onChange={(e) => updateProject(idx, "codeUrl", e.target.value)}
                            className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary/50 text-sm font-mono"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-400 mb-1">Demo URL</label>
                          <input
                            type="text"
                            value={project.demoUrl}
                            onChange={(e) => updateProject(idx, "demoUrl", e.target.value)}
                            className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary/50 text-sm font-mono"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs text-gray-400 mb-1">Tags (comma separated)</label>
                          <input
                            type="text"
                            value={project.tags.join(", ")}
                            onChange={(e) => {
                              const tagsList = e.target.value.split(",").map(t => t.trim()).filter(Boolean);
                              updateProject(idx, "tags", tagsList);
                            }}
                            className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary/50 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-400 mb-1">Card Background Gradient</label>
                          <input
                            type="text"
                            value={project.gradient}
                            onChange={(e) => updateProject(idx, "gradient", e.target.value)}
                            className="w-full px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary/50 text-sm font-mono"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Preview Card Mini */}
                    <div className="md:col-span-4 flex flex-col justify-center">
                      <div className="text-center mb-2">
                        <span className="text-[10px] uppercase font-mono tracking-wider text-gray-500">Live Preview Card</span>
                      </div>
                      <div className="rounded-xl overflow-hidden bg-white/[0.02] border border-white/10 text-left">
                        <div className={`h-24 bg-gradient-to-br ${project.gradient} flex items-center justify-center`}>
                          <span className="text-sm font-bold text-white/45">{project.title}</span>
                        </div>
                        <div className="p-4">
                          <h4 className="font-bold text-sm text-white mb-1">{project.title}</h4>
                          <p className="text-xs text-gray-400 line-clamp-2 mb-2">{project.description}</p>
                          <div className="flex flex-wrap gap-1">
                            {project.tags.slice(0, 3).map(t => (
                              <span key={t} className="text-[9px] px-1.5 py-0.5 bg-white/5 rounded text-primary">{t}</span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "skills" && (
            <div className="glass-card rounded-2xl p-6 border border-white/10 space-y-8">
              <h2 className="text-xl font-bold text-white mb-6">Technical Skills Stack</h2>
              
              <div className="space-y-8">
                {data.skillGroups.map((group, groupIdx) => (
                  <div key={groupIdx} className="p-5 bg-white/[0.02] border border-white/5 rounded-xl space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-1/2">
                        <label className="block text-[10px] uppercase font-mono text-primary mb-1">Category Title</label>
                        <input
                          type="text"
                          value={group.title}
                          onChange={(e) => updateSkillGroupName(groupIdx, e.target.value)}
                          className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary/50 text-sm font-bold"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs text-gray-400 mb-2">Skill Items</label>
                      <div className="flex flex-wrap gap-2.5">
                        {group.skills.map((skill, skillIdx) => (
                          <div key={skillIdx} className="flex items-center gap-1 bg-white/5 border border-white/10 rounded-lg pl-3 pr-1 py-1">
                            <input
                              type="text"
                              value={skill}
                              onChange={(e) => updateSkillInGroup(groupIdx, skillIdx, e.target.value)}
                              className="bg-transparent border-none focus:outline-none text-xs text-gray-300 font-medium w-24"
                            />
                            <button
                              onClick={() => deleteSkillFromGroup(groupIdx, skillIdx)}
                              className="p-1 rounded text-gray-500 hover:text-red-400 transition-colors"
                            >
                              <X size={12} />
                            </button>
                          </div>
                        ))}
                        <button
                          onClick={() => addSkillToGroup(groupIdx)}
                          className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 text-xs font-semibold transition-all"
                        >
                          <Plus size={12} /> Add Skill
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "timeline-achieve" && (
            <div className="space-y-6">
              {/* Achievements stats section */}
              <div className="glass-card rounded-2xl p-6 border border-white/10 space-y-6">
                <h2 className="text-xl font-bold text-white">Milestone Statistics (Achievements)</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {data.achievements.map((item, idx) => (
                    <div key={item.id || idx} className="p-4 bg-white/[0.02] border border-white/5 rounded-xl space-y-4">
                      <div>
                        <label className="block text-xs text-gray-400 mb-1">Label</label>
                        <input
                          type="text"
                          value={item.label}
                          onChange={(e) => updateAchievement(idx, "label", e.target.value)}
                          className="w-full px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary/50 text-sm font-semibold"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-xs text-gray-400 mb-1">Number Value</label>
                          <input
                            type="number"
                            value={item.value}
                            onChange={(e) => updateAchievement(idx, "value", Number(e.target.value))}
                            className="w-full px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary/50 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-400 mb-1">Suffix</label>
                          <input
                            type="text"
                            value={item.suffix}
                            onChange={(e) => updateAchievement(idx, "suffix", e.target.value)}
                            className="w-full px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary/50 text-sm"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs text-gray-400 mb-1">Description</label>
                        <input
                          type="text"
                          value={item.description}
                          onChange={(e) => updateAchievement(idx, "description", e.target.value)}
                          className="w-full px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary/50 text-xs text-gray-400"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-xs text-gray-400 mb-1">Glow Color</label>
                          <input
                            type="text"
                            value={item.color}
                            onChange={(e) => updateAchievement(idx, "color", e.target.value)}
                            className="w-full px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary/50 text-xs font-mono"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-400 mb-1">Icon Name</label>
                          <select
                            value={item.icon}
                            onChange={(e) => updateAchievement(idx, "icon", e.target.value)}
                            className="w-full px-3 py-1.5 rounded-lg bg-[#0c0f17] border border-white/10 text-white focus:outline-none focus:border-primary/50 text-xs"
                          >
                            <option value="Brain">Brain</option>
                            <option value="Code2">Code2</option>
                            <option value="Trophy">Trophy</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Learning journey timeline section */}
              <div className="glass-card rounded-2xl p-6 border border-white/10 space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold text-white">Learning Journey Timeline</h2>
                  <button
                    onClick={addMilestone}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary border border-primary/20 text-xs font-semibold transition-all"
                  >
                    <Plus size={14} /> Add Milestone
                  </button>
                </div>

                <div className="space-y-4">
                  {data.timeline.map((item, idx) => (
                    <div key={idx} className="p-4 bg-white/[0.02] border border-white/5 rounded-xl space-y-4 relative group">
                      <button
                        onClick={() => deleteMilestone(idx)}
                        className="absolute top-4 right-4 p-1.5 rounded bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 opacity-0 group-hover:opacity-100 transition-all"
                        title="Delete milestone"
                      >
                        <Trash2 size={14} />
                      </button>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs text-gray-400 mb-1">Milestone Name</label>
                          <input
                            type="text"
                            value={item.title}
                            onChange={(e) => updateMilestone(idx, "title", e.target.value)}
                            className="w-full px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary/50 text-sm font-semibold"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-400 mb-1">Period (e.g. 2026 - Present)</label>
                          <input
                            type="text"
                            value={item.period}
                            onChange={(e) => updateMilestone(idx, "period", e.target.value)}
                            className="w-full px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary/50 text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs text-gray-400 mb-1">Icon Name</label>
                          <select
                            value={item.icon}
                            onChange={(e) => updateMilestone(idx, "icon", e.target.value)}
                            className="w-full px-3 py-1.5 rounded-lg bg-[#0c0f17] border border-white/10 text-white focus:outline-none focus:border-primary/50 text-sm"
                          >
                            <option value="Terminal">Terminal</option>
                            <option value="Code">Code</option>
                            <option value="Brain">Brain</option>
                            <option value="Network">Network</option>
                            <option value="Cpu">Cpu</option>
                            <option value="Settings">Settings</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs text-gray-400 mb-1">Description</label>
                        <input
                          type="text"
                          value={item.description}
                          onChange={(e) => updateMilestone(idx, "description", e.target.value)}
                          className="w-full px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary/50 text-sm text-gray-300"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "contact" && (
            <div className="glass-card rounded-2xl p-6 border border-white/10 space-y-6">
              <h2 className="text-xl font-bold text-white mb-6">Contact & Social Connections</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5">Email Address</label>
                  <input
                    type="email"
                    value={data.contact.email}
                    onChange={(e) => updateContact("email", e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary/50 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5">LinkedIn Profile Link</label>
                  <input
                    type="text"
                    value={data.contact.linkedin}
                    onChange={(e) => updateContact("linkedin", e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary/50 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5">GitHub Profile Link</label>
                  <input
                    type="text"
                    value={data.contact.github}
                    onChange={(e) => updateContact("github", e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary/50 text-sm font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs text-gray-400 mb-1.5">Resume PDF URL</label>
                  <input
                    type="text"
                    value={data.contact.resumeUrl}
                    onChange={(e) => updateContact("resumeUrl", e.target.value)}
                    className="w-full px-4 py-2.5 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-primary/50 text-sm font-mono"
                  />
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

// Small helper icon component for the inline deletion button
function XIcon({ size }: { size: number }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  );
}

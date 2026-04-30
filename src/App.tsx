import { useState, useEffect, useRef, useCallback } from 'react';
import Lenis from 'lenis';
import { Sidebar } from './components/Sidebar';
import { Introduction } from './sections/Introduction';
import { Variables } from './sections/Variables';
import { DataTypes } from './sections/DataTypes';
import { BasicOperators } from './sections/BasicOperators';
import { Conditionals } from './sections/Conditionals';
import { Functions } from './sections/Functions';
import { ArrowFunctions } from './sections/ArrowFunctions';
import { Objects } from './sections/Objects';
import { Arrays } from './sections/Arrays';
import { MapFilter } from './sections/MapFilter';
import { Loops } from './sections/Loops';
import { AsyncAwait } from './sections/AsyncAwait';
import { Promises } from './sections/promises'
import { 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle2, 
  Menu, 
  X, 
  Lock,
  Unlock,
  GraduationCap,
  BookOpen,
  AlertCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const modules: { id: string; title: string; component: React.ComponentType }[] = [
  { id: 'intro', title: 'Introduction', component: Introduction },
  { id: 'variables', title: 'Variables', component: Variables },
  { id: 'datatypes', title: 'Data Types', component: DataTypes },
  { id: 'operators', title: 'Basic Operators', component: BasicOperators },
  { id: 'conditionals', title: 'Conditional Branching', component: Conditionals },
  { id: 'loops', title: 'Loops', component: Loops },
  { id: 'functions', title: 'Functions', component: Functions },
  { id: 'arrow', title: 'Arrow Functions', component: ArrowFunctions },
  { id: 'objects', title: 'Objects', component: Objects },
  { id: 'arrays', title: 'Arrays', component: Arrays },
  { id: 'mapfilter', title: 'Map & Filter', component: MapFilter },
  { id: 'asyncawait', title: 'Async & Await', component: AsyncAwait },
  { id: 'promises', title: 'Promises', component: Promises },

];

// Storage keys
const STORAGE_KEYS = {
  ACTIVE_MODULE: 'js-academy-active-module',
  COMPLETED_MODULES: 'js-academy-completed-modules',
  LAST_VISITED: 'js-academy-last-visited',
  TRAINING_MODE: 'js-academy-training-mode',
  UNLOCKED_MODULES: 'js-academy-unlocked-modules'
};

// Training modes
type TrainingMode = 'locked' | 'unlocked';

function App() {
  // Initialize state from localStorage or defaults
  const [activeModule, setActiveModule] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.ACTIVE_MODULE);
    return saved && modules.find(m => m.id === saved) ? saved : 'intro';
  });
  
  const [completedModules, setCompletedModules] = useState<string[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.COMPLETED_MODULES);
    try {
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Training mode state
  const [trainingMode, setTrainingMode] = useState<TrainingMode>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.TRAINING_MODE);
    return (saved as TrainingMode) || 'locked';
  });

  // Unlocked modules (for unlocked mode, all are unlocked)
  const [unlockedModules, setUnlockedModules] = useState<string[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.UNLOCKED_MODULES);
    try {
      return saved ? JSON.parse(saved) : ['intro'];
    } catch {
      return ['intro'];
    }
  });
  
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showResumePrompt, setShowResumePrompt] = useState(false);
  const [showModeSwitchConfirm, setShowModeSwitchConfirm] = useState(false);
  const [pendingMode, setPendingMode] = useState<TrainingMode | null>(null);
  
  const lenisRef = useRef<Lenis | null>(null);

  const activeModuleIndex = modules.findIndex(m => m.id === activeModule);
  const ActiveComponent = modules[activeModuleIndex]?.component || Introduction;

  // Calculate which modules should be locked
  const isModuleLocked = useCallback((_moduleId: string, index: number) => {
    if (trainingMode === 'unlocked') return false;
    
    // First module is always unlocked
    if (index === 0) return false;
    
    // Check if previous module is completed
    const prevModuleId = modules[index - 1]?.id;
    return !completedModules.includes(prevModuleId);
  }, [trainingMode, completedModules]);

  // Save to localStorage whenever state changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ACTIVE_MODULE, activeModule);
  }, [activeModule]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.COMPLETED_MODULES, JSON.stringify(completedModules));
  }, [completedModules]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TRAINING_MODE, trainingMode);
  }, [trainingMode]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.UNLOCKED_MODULES, JSON.stringify(unlockedModules));
  }, [unlockedModules]);

  // Track last visit time
  useEffect(() => {
    const now = new Date().toISOString();
    localStorage.setItem(STORAGE_KEYS.LAST_VISITED, now);
  }, []);

  // Check for resume on mount
  useEffect(() => {
    const lastVisited = localStorage.getItem(STORAGE_KEYS.LAST_VISITED);
    const savedModule = localStorage.getItem(STORAGE_KEYS.ACTIVE_MODULE);
    
    if (lastVisited && savedModule && savedModule !== 'intro') {
      const lastVisitDate = new Date(lastVisited);
      const now = new Date();
      const hoursSinceVisit = (now.getTime() - lastVisitDate.getTime()) / (1000 * 60 * 60);
      
      // Show resume prompt if returning after 1 hour and not at beginning
      if (hoursSinceVisit > 1 && savedModule !== activeModule) {
        setShowResumePrompt(true);
      }
    }
  }, []);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  const handleModuleChange = useCallback((moduleId: string) => {
    const moduleIndex = modules.findIndex(m => m.id === moduleId);
    
    // Check if module is locked
    if (isModuleLocked(moduleId, moduleIndex)) {
      return; // Prevent navigation to locked module
    }

    setActiveModule(moduleId);
    setSidebarOpen(false);
    
    // Save immediately
    localStorage.setItem(STORAGE_KEYS.ACTIVE_MODULE, moduleId);
    
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, {
        duration: 0.8,
        easing: (t) => 1 - Math.pow(1 - t, 3),
      });
    }
  }, [isModuleLocked]);

  const markAsComplete = useCallback(() => {
    if (!completedModules.includes(activeModule)) {
      const updated = [...completedModules, activeModule];
      setCompletedModules(updated);
      localStorage.setItem(STORAGE_KEYS.COMPLETED_MODULES, JSON.stringify(updated));
      
      // Auto-unlock next module in locked mode
      const nextIndex = activeModuleIndex + 1;
      if (nextIndex < modules.length) {
        const nextModuleId = modules[nextIndex].id;
        if (!unlockedModules.includes(nextModuleId)) {
          const newUnlocked = [...unlockedModules, nextModuleId];
          setUnlockedModules(newUnlocked);
        }
      }
    }
  }, [activeModule, completedModules, activeModuleIndex, unlockedModules]);

  const goToNext = useCallback(() => {
    if (activeModuleIndex < modules.length - 1) {
      const nextIndex = activeModuleIndex + 1;
      const nextModuleId = modules[nextIndex].id;
      
      // Check if next module is locked
      if (isModuleLocked(nextModuleId, nextIndex)) {
        return; // Prevent navigation
      }
      
      markAsComplete();
      handleModuleChange(nextModuleId);
    }
  }, [activeModuleIndex, isModuleLocked, markAsComplete, handleModuleChange]);

  const goToPrevious = useCallback(() => {
    if (activeModuleIndex > 0) {
      const prevIndex = activeModuleIndex - 1;
      const prevModuleId = modules[prevIndex].id;
      handleModuleChange(prevModuleId);
    }
  }, [activeModuleIndex, handleModuleChange]);

  // Switch training mode
  const switchMode = useCallback((newMode: TrainingMode) => {
    if (newMode === trainingMode) return;
    
    if (newMode === 'unlocked') {
      // Unlock all modules
      const allModuleIds = modules.map(m => m.id);
      setUnlockedModules(allModuleIds);
    } else {
      // Lock mode: reset to only completed + next
      const completedAndNext = [...completedModules];
      const nextIndex = completedModules.length;
      if (nextIndex < modules.length) {
        completedAndNext.push(modules[nextIndex].id);
      }
      setUnlockedModules(completedAndNext.length > 0 ? completedAndNext : ['intro']);
    }
    
    setTrainingMode(newMode);
    setShowModeSwitchConfirm(false);
    setPendingMode(null);
  }, [trainingMode, completedModules]);

  // Request mode switch with confirmation
  const requestModeSwitch = useCallback((newMode: TrainingMode) => {
    if (newMode === trainingMode) return;
    
    setPendingMode(newMode);
    setShowModeSwitchConfirm(true);
  }, [trainingMode]);

  // Reset all progress
  const resetProgress = useCallback(() => {
    if (confirm('Are you sure? This will reset all your progress.')) {
      setActiveModule('intro');
      setCompletedModules([]);
      setUnlockedModules(['intro']);
      setTrainingMode('locked');
      localStorage.removeItem(STORAGE_KEYS.ACTIVE_MODULE);
      localStorage.removeItem(STORAGE_KEYS.COMPLETED_MODULES);
      localStorage.removeItem(STORAGE_KEYS.LAST_VISITED);
      localStorage.removeItem(STORAGE_KEYS.TRAINING_MODE);
      localStorage.removeItem(STORAGE_KEYS.UNLOCKED_MODULES);
      setShowResumePrompt(false);
    }
  }, []);

  // Resume from last session
  const resumeProgress = useCallback(() => {
    const savedModule = localStorage.getItem(STORAGE_KEYS.ACTIVE_MODULE);
    if (savedModule && modules.find(m => m.id === savedModule)) {
      setActiveModule(savedModule);
    }
    setShowResumePrompt(false);
  }, []);

  // Calculate overall progress percentage
  const progressPercentage = Math.round((completedModules.length / modules.length) * 100);

  // Check if next button should be disabled
  const isNextLocked = activeModuleIndex < modules.length - 1 && 
    isModuleLocked(modules[activeModuleIndex + 1]?.id, activeModuleIndex + 1);

  return (
    <div className="min-h-screen bg-[#0a0a0f] font-sans">
      {/* Mode Switch Confirmation Modal */}
      {showModeSwitchConfirm && pendingMode && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                pendingMode === 'unlocked' ? 'bg-green-500/20' : 'bg-amber-500/20'
              }`}>
                {pendingMode === 'unlocked' ? (
                  <Unlock className="w-6 h-6 text-green-400" />
                ) : (
                  <Lock className="w-6 h-6 text-amber-400" />
                )}
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">
                  Switch to {pendingMode === 'unlocked' ? 'Unlocked' : 'Training'} Mode?
                </h3>
              </div>
            </div>
            
            <p className="text-slate-400 mb-6">
              {pendingMode === 'unlocked' 
                ? 'All modules will be unlocked and you can jump to any topic. Your progress will still be tracked.'
                : 'Modules will be locked sequentially. You must complete each module to unlock the next one.'}
            </p>
            
            <div className="flex gap-3">
              <Button
                onClick={() => switchMode(pendingMode)}
                className={`flex-1 text-white ${
                  pendingMode === 'unlocked' 
                    ? 'bg-green-600 hover:bg-green-500' 
                    : 'bg-amber-600 hover:bg-amber-500'
                }`}
              >
                {pendingMode === 'unlocked' ? 'Unlock All' : 'Enable Lock'}
              </Button>
              <Button
                onClick={() => {
                  setShowModeSwitchConfirm(false);
                  setPendingMode(null);
                }}
                variant="outline"
                className="flex-1 border-slate-600 text-slate-300 hover:bg-slate-800"
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Resume Prompt Modal */}
      {showResumePrompt && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-2">Welcome Back! 👋</h3>
            <p className="text-slate-400 mb-6">
              You were last studying <strong className="text-blue-400">
                {modules.find(m => m.id === localStorage.getItem(STORAGE_KEYS.ACTIVE_MODULE))?.title}
              </strong>. You have completed <strong className="text-green-400">{progressPercentage}%</strong> of the course.
            </p>
            <div className="flex gap-3">
              <Button
                onClick={resumeProgress}
                className="flex-1 bg-blue-600 hover:bg-blue-500 text-white"
              >
                Resume Where I Left Off
              </Button>
              <Button
                onClick={() => setShowResumePrompt(false)}
                variant="outline"
                className="flex-1 border-slate-600 text-slate-300 hover:bg-slate-800"
              >
                Start from Beginning
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Sidebar Toggle */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2.5 bg-slate-800/90 backdrop-blur rounded-xl text-white shadow-lg border border-slate-700/50 hover:bg-slate-700 transition-all duration-200"
      >
        {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-72 h-screen overflow-hidden
        transform transition-transform duration-300 ease-out
        lg:translate-x-0
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <Sidebar 
          activeModule={activeModule} 
          onModuleChange={handleModuleChange}
          completedModules={completedModules}
          onReset={resetProgress}
          isModuleLocked={isModuleLocked}
          trainingMode={trainingMode}
          onModeSwitch={requestModeSwitch}
        />
      </div>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 lg:hidden transition-opacity"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="lg:ml-72 min-h-screen">
        {/* Header */}
        <header className="sticky top-0 z-20 bg-[#0a0a0f]/90 backdrop-blur-xl border-b border-slate-800/60 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="lg:hidden ml-14">
              <h2 className="text-lg font-semibold text-white tracking-tight">
                {modules[activeModuleIndex]?.title}
              </h2>
            </div>
            <div className="hidden lg:block">
              <h2 className="text-xl font-semibold text-white tracking-tight">
                {modules[activeModuleIndex]?.title}
              </h2>
              <p className="text-sm font-medium text-slate-400 mt-0.5 tracking-wide">
                Module {activeModuleIndex + 1} of {modules.length} • {progressPercentage}% Complete
              </p>
            </div>
            
            <div className="flex items-center gap-3">
              {/* Training Mode Indicator */}
              <div className={`
                hidden sm:flex items-center gap-2 text-sm font-medium px-3 py-1.5 rounded-full border
                ${trainingMode === 'locked' 
                  ? 'bg-amber-500/10 text-amber-400 border-amber-500/30' 
                  : 'bg-green-500/10 text-green-400 border-green-500/30'}
              `}>
                {trainingMode === 'locked' ? (
                  <>
                    <GraduationCap className="w-4 h-4" />
                    <span>Training Mode</span>
                  </>
                ) : (
                  <>
                    <BookOpen className="w-4 h-4" />
                    <span>Unlocked Mode</span>
                  </>
                )}
              </div>

              <div className="hidden sm:flex items-center gap-2 text-sm font-medium text-slate-400 bg-slate-800/50 px-3 py-1.5 rounded-full">
                <CheckCircle2 className="w-4 h-4 text-green-400" />
                <span>{completedModules.length} / {modules.length} completed</span>
              </div>
              
              {!completedModules.includes(activeModule) && (
                <Button
                  onClick={markAsComplete}
                  variant="outline"
                  size="sm"
                  className="border-green-500/40 text-green-400 hover:bg-green-500/10 hover:border-green-500/60 font-medium"
                >
                  <CheckCircle2 className="w-4 h-4 mr-2" />
                  Mark Complete
                </Button>
              )}
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="mt-4 h-1.5 bg-slate-800/80 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-yellow-400 via-amber-400 to-yellow-500 transition-all duration-700 ease-out"
              style={{ width: `${((activeModuleIndex + 1) / modules.length) * 100}%` }}
            />
          </div>
        </header>

        {/* Content */}
        <main className="p-6 lg:p-8 max-w-5xl mx-auto">
          <ActiveComponent />
          
          {/* Navigation Footer */}
          <div className="mt-16 pt-8 border-t border-slate-800/60">
            <div className="flex items-center justify-between">
              <Button
                onClick={goToPrevious}
                disabled={activeModuleIndex === 0}
                variant="outline"
                className="border-slate-600 text-slate-300 hover:bg-slate-800 disabled:opacity-40 font-medium"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>
              
              <div className="text-sm font-medium text-slate-500 bg-slate-800/30 px-4 py-2 rounded-full">
                {activeModuleIndex + 1} / {modules.length}
              </div>
              
              <div className="relative">
                <Button
                  onClick={goToNext}
                  disabled={activeModuleIndex === modules.length - 1 || isNextLocked}
                  className="bg-yellow-500 hover:bg-yellow-400 text-black disabled:opacity-40 disabled:cursor-not-allowed font-medium shadow-lg shadow-yellow-500/20"
                >
                  {isNextLocked ? (
                    <>
                      <Lock className="w-4 h-4 mr-2" />
                      Locked
                    </>
                  ) : (
                    <>
                      Next
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
                
                {/* Tooltip for locked state */}
                {isNextLocked && (
                  <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-3 py-2 bg-amber-500/10 border border-amber-500/30 rounded-lg text-xs text-amber-400 whitespace-nowrap">
                    <div className="flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5" />
                      Complete this module to unlock
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="mt-16 pt-8 border-t border-slate-800/60 text-center">
            <p className="text-slate-500 text-sm font-medium tracking-wide">
              JavaScript Training - Interactive Learning Platform
            </p>
            <p className="text-slate-600 text-xs mt-2 font-medium">
              Practice makes perfect. Keep coding! 🚀- fritziboi
            </p>
          </footer>
        </main>
      </div>
    </div>
  );
}

export default App;

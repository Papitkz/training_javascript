import { 
  BookOpen, 
  Code, 
  Database, 
  CheckCircle2,
  Circle,
  RotateCcw,
  Lock,
  Unlock,
  GraduationCap,
  Variable,
  Binary,
  GitBranch,
  FunctionSquare,
  ArrowRight,
  Box,
  List,
  Filter,
  RotateCw, // <-- Added this import for the Loops icon,
  Timer,
  Workflow 
} from 'lucide-react';

interface Module {
  id: string;
  title: string;
  icon: React.ReactNode;
}

// Training modes
type TrainingMode = 'locked' | 'unlocked';

interface SidebarProps {
  activeModule: string;
  onModuleChange: (moduleId: string) => void;
  completedModules: string[];
  onReset?: () => void;
  isModuleLocked?: (moduleId: string, index: number) => boolean;
  trainingMode?: TrainingMode;
  onModeSwitch?: (mode: TrainingMode) => void;
}

const modules: Module[] = [
  { id: 'intro', title: 'Introduction', icon: <BookOpen className="w-5 h-5" /> },
  { id: 'variables', title: 'Variables', icon: <Variable className="w-5 h-5" /> },
  { id: 'datatypes', title: 'Data Types', icon: <Database className="w-5 h-5" /> },
  { id: 'operators', title: 'Basic Operators', icon: <Binary className="w-5 h-5" /> },
  { id: 'conditionals', title: 'Conditional Branching', icon: <GitBranch className="w-5 h-5" /> },
  { id: 'loops', title: 'Loops: while and for', icon: <RotateCw className="w-5 h-5" /> }, // <-- Added this line
  { id: 'functions', title: 'Functions', icon: <FunctionSquare className="w-5 h-5" /> },
  { id: 'arrow', title: 'Arrow Functions', icon: <ArrowRight className="w-5 h-5" /> },
  { id: 'objects', title: 'Objects', icon: <Box className="w-5 h-5" /> },
  { id: 'arrays', title: 'Arrays', icon: <List className="w-5 h-5" /> },
  { id: 'mapfilter', title: 'Map & Filter', icon: <Filter className="w-5 h-5" /> },
  { id: 'asyncawait', title: 'Async & Await', icon: <Timer className="w-5 h-5" /> },
  { id: 'promises', title: 'Promises', icon: <Workflow className="w-5 h-5" /> },

];

export const Sidebar = ({ 
  activeModule, 
  onModuleChange, 
  completedModules, 
  onReset,
  isModuleLocked,
  trainingMode = 'locked',
  onModeSwitch
}: SidebarProps) => {
  const progress = Math.round((completedModules.length / modules.length) * 100);

  return (
    <div className="w-72 h-full bg-[#0a0a0f] border-r border-slate-800/60 flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-slate-800/60 flex-shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center shadow-lg shadow-yellow-500/20">
            <Code className="w-6 h-6 text-black" />
          </div>
          <div>
            <h1 className="font-bold text-lg text-white tracking-tight">JavaScript</h1>
            <p className="text-xs text-slate-400 font-medium">Training</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto min-h-0 p-4">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4 px-3">
          Learning Modules
        </p>
        
        <div className="space-y-1">
          {modules.map((module, index) => {
            const isActive = activeModule === module.id;
            const isCompleted = completedModules.includes(module.id);
            const locked = isModuleLocked ? isModuleLocked(module.id, index) : false;

            return (
              <button
                key={module.id}
                onClick={() => !locked && onModuleChange(module.id)}
                disabled={locked}
                className={`
                  w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all duration-200 group relative
                  ${isActive
                    ? 'bg-yellow-500 text-black shadow-lg shadow-yellow-500/20'
                    : locked
                      ? 'text-slate-600 cursor-not-allowed'
                      : 'text-slate-400 hover:bg-slate-800/60 hover:text-slate-200'
                  }
                `}
              >
                <span className={`
                  flex-shrink-0 transition-colors
                  ${isActive ? 'text-black' : isCompleted ? 'text-green-400' : locked ? 'text-slate-600' : 'text-slate-500 group-hover:text-slate-300'}
                `}>
                  {module.icon}
                </span>
                
                <span className="flex-1 text-left truncate">
                  {module.title}
                </span>
                
                {locked ? (
                  <Lock className="w-4 h-4 text-slate-600 flex-shrink-0" />
                ) : isCompleted ? (
                  <CheckCircle2 className="w-4 h-4 text-green-400 flex-shrink-0" />
                ) : isActive ? (
                  <div className="w-1.5 h-1.5 rounded-full bg-black flex-shrink-0" />
                ) : (
                  <Circle className="w-4 h-4 text-slate-600 flex-shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Training Mode Toggle */}
      {onModeSwitch && (
        <div className="px-4 py-3 border-t border-slate-800/60">
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 px-2">
            Learning Mode
          </p>
          <div className="flex gap-2">
            <button
              onClick={() => onModeSwitch('locked')}
              className={`flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all border ${
                trainingMode === 'locked'
                  ? 'bg-amber-500/15 text-amber-400 border-amber-500/40 shadow-lg shadow-amber-500/10'
                  : 'bg-slate-800/60 text-slate-500 border-slate-700 hover:bg-slate-800 hover:text-slate-300'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              Training
            </button>
            <button
              onClick={() => onModeSwitch('unlocked')}
              className={`flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all border ${
                trainingMode === 'unlocked'
                  ? 'bg-green-500/15 text-green-400 border-green-500/40 shadow-lg shadow-green-500/10'
                  : 'bg-slate-800/60 text-slate-500 border-slate-700 hover:bg-slate-800 hover:text-slate-300'
              }`}
            >
              <Unlock className="w-4 h-4" />
              Unlocked
            </button>
          </div>
          <p className="text-[10px] text-slate-600 mt-2 px-2 leading-relaxed">
            {trainingMode === 'locked' 
              ? 'Complete each module to unlock the next one.'
              : 'All modules are accessible. Jump to any topic.'}
          </p>
        </div>
      )}

      {/* Progress Footer */}
      <div className="p-4 border-t border-slate-800/60 bg-[#0a0a0f] flex-shrink-0">
        <div className="bg-slate-800/40 rounded-xl p-4 border border-slate-700/30">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Your Progress</p>
            <span className="text-sm font-bold text-yellow-400">{progress}%</span>
          </div>
          
          <div className="h-2 bg-slate-700/50 rounded-full overflow-hidden mb-3">
            <div 
              className="h-full bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          
          <p className="text-xs text-slate-500 font-medium mb-3">
            {completedModules.length} of {modules.length} modules completed
          </p>

          {/* Reset Button */}
          {onReset && progress > 0 && (
            <button
              onClick={onReset}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-slate-800 hover:bg-red-500/10 hover:text-red-400 text-slate-500 text-xs font-medium transition-all border border-slate-700 hover:border-red-500/30"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset All Progress
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
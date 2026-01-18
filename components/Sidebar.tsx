
import React from 'react';
import { LEARNING_MODULES, getIconComponent } from '../constants';
import { LearningModule } from '../types';
import { GraduationCap, X, ChevronRight } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectModule: (module: LearningModule) => void;
  activeModuleId: string | undefined;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, onSelectModule, activeModuleId }) => {
  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside className={`
        fixed top-0 left-0 h-full w-72 glass-effect z-50 transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:block
      `}>
        <div className="flex flex-col h-full">
          <div className="p-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-xl text-white">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-700 to-indigo-600">
                EduPath AI
              </h1>
            </div>
            <button onClick={onClose} className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-lg">
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="px-6 py-4">
            <h2 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-4">
              Learning Focus Areas
            </h2>
            <nav className="space-y-2">
              {LEARNING_MODULES.map((module) => (
                <button
                  key={module.id}
                  onClick={() => {
                    onSelectModule(module);
                    onClose();
                  }}
                  className={`
                    w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all group
                    ${activeModuleId === module.id 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
                      : 'text-slate-600 hover:bg-white hover:shadow-sm'}
                  `}
                >
                  <span className={`${activeModuleId === module.id ? 'text-white' : 'text-blue-500'}`}>
                    {getIconComponent(module.icon)}
                  </span>
                  <div className="flex-1 text-left">
                    <p className="block">{module.title}</p>
                  </div>
                  <ChevronRight className={`w-4 h-4 transition-transform group-hover:translate-x-0.5 ${activeModuleId === module.id ? 'text-blue-100' : 'text-slate-300'}`} />
                </button>
              ))}
            </nav>
          </div>

          <div className="mt-auto p-6 border-t border-slate-100">
            <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-100">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-widest">SDG 4 Impact</span>
              </div>
              <p className="text-xs text-emerald-800 leading-relaxed">
                Building accessible tools to bridge the global educational gap. Quality learning for all.
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;

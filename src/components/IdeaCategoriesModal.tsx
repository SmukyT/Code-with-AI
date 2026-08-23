import React from 'react';
import { X, Heart, Briefcase, Wallet, BookOpen, Home, Smile, Lightbulb } from 'lucide-react';
import { IDEA_CATEGORIES } from '../data/categories';

interface IdeaCategoriesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectCategoryPrompt?: (categoryName: string) => void;
}

export const IdeaCategoriesModal: React.FC<IdeaCategoriesModalProps> = ({
  isOpen,
  onClose,
  onSelectCategoryPrompt,
}) => {
  if (!isOpen) return null;

  const renderIcon = (name: string) => {
    const props = { className: 'w-5 h-5 text-amber-700' };
    switch (name) {
      case 'Heart':
        return <Heart {...props} />;
      case 'Briefcase':
        return <Briefcase {...props} />;
      case 'Wallet':
        return <Wallet {...props} />;
      case 'BookOpen':
        return <BookOpen {...props} />;
      case 'Home':
        return <Home {...props} />;
      case 'Smile':
        return <Smile {...props} />;
      default:
        return <Lightbulb {...props} />;
    }
  };

  return (
    <div
      id="idea-categories-backdrop"
      className="fixed inset-0 z-50 bg-slate-900/30 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        id="idea-categories-modal"
        className="bg-white rounded-3xl shadow-2xl shadow-slate-200/50 border border-slate-100 w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 bg-slate-50/60">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-indigo-50 border border-indigo-100 rounded-xl text-indigo-600">
              <Lightbulb className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800">
                Przykładowe obszary
              </h3>
              <p className="text-xs text-slate-500">
                Wybierz jeden obszar, który dzisiaj najbardziej wymaga Twojej uwagi.
              </p>
            </div>
          </div>
          <button
            id="close-idea-modal-btn"
            type="button"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 rounded-xl transition-colors"
            aria-label="Zamknij"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Categories Grid */}
        <div className="p-6 overflow-y-auto space-y-3">
          {IDEA_CATEGORIES.map((cat) => (
            <div
              key={cat.id}
              className="p-4 rounded-2xl border border-slate-100 bg-slate-50/70 hover:bg-indigo-50/40 hover:border-indigo-200 transition-colors flex items-start gap-3.5"
            >
              <div className="p-2.5 bg-white rounded-xl border border-slate-200/70 shadow-2xs shrink-0 mt-0.5 text-indigo-600">
                {renderIcon(cat.iconName)}
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-slate-800 text-sm sm:text-base">
                  {cat.name}
                </h4>
                <p className="text-xs sm:text-sm text-slate-500 mt-1 leading-relaxed">
                  {cat.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end">
          <button
            id="modal-confirm-btn"
            type="button"
            onClick={onClose}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-xl transition-colors shadow-sm shadow-indigo-200"
          >
            Wracam do wpisu
          </button>
        </div>
      </div>
    </div>
  );
};

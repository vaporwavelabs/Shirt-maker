import React, { useState } from 'react';
import { SavedDesign, GarmentSpec } from '../types';
import { GARMENT_SPECS } from '../data/garments';
import { FolderHeart, Plus, Trash2, Copy, ArrowRight, X, Clock, Shirt } from 'lucide-react';

interface SavedDesignsModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedDesigns: SavedDesign[];
  onLoadDesign: (design: SavedDesign) => void;
  onDeleteDesign: (id: string) => void;
  onDuplicateDesign: (design: SavedDesign) => void;
  onSaveCurrentDesign: (title: string) => void;
  currentGarment: GarmentSpec;
}

export const SavedDesignsModal: React.FC<SavedDesignsModalProps> = ({
  isOpen,
  onClose,
  savedDesigns,
  onLoadDesign,
  onDeleteDesign,
  onDuplicateDesign,
  onSaveCurrentDesign,
  currentGarment,
}) => {
  const [newTitle, setNewTitle] = useState<string>('');
  const [isSavingNew, setIsSavingNew] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleSaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onSaveCurrentDesign(newTitle.trim());
    setNewTitle('');
    setIsSavingNew(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md">
      <div className="bg-white/85 backdrop-blur-2xl w-full max-w-xl rounded-3xl shadow-2xl border border-white/80 overflow-hidden flex flex-col max-h-[85vh] animate-in fade-in zoom-in-95 duration-150">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-white/60 flex items-center justify-between bg-white/40">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-sm">
              <FolderHeart className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900">Saved Design Projects</h3>
              <p className="text-xs text-slate-500">Access and load your saved shirt templates</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-white/80 cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-4 flex-1">
          {/* Quick Save Current Workspace */}
          {isSavingNew ? (
            <form onSubmit={handleSaveSubmit} className="bg-white/70 backdrop-blur-md border border-white/90 p-4 rounded-2xl space-y-2.5 shadow-2xs">
              <label className="text-xs font-bold text-slate-900 block">Name Your Design</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  autoFocus
                  placeholder="e.g. Summer Vintage Mountain Tee"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="flex-1 px-3.5 py-2 bg-white/80 border border-white/90 rounded-xl text-xs focus:outline-indigo-600 shadow-2xs placeholder:text-slate-400"
                />
                <button
                  type="submit"
                  disabled={!newTitle.trim()}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-bold rounded-xl cursor-pointer transition-all shadow-sm"
                >
                  Save Now
                </button>
                <button
                  type="button"
                  onClick={() => setIsSavingNew(false)}
                  className="px-3.5 py-2 bg-white/80 border border-white/90 text-slate-700 text-xs font-semibold rounded-xl hover:bg-white cursor-pointer shadow-2xs"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <button
              type="button"
              onClick={() => setIsSavingNew(true)}
              className="w-full py-3 px-4 bg-slate-900 hover:bg-black text-white font-bold rounded-2xl text-xs flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-slate-900/10 transition-all"
            >
              <Plus className="w-4 h-4 stroke-[2.5]" />
              Save Current Workspace as New Design
            </button>
          )}

          {/* List of Saved Projects */}
          {savedDesigns.length === 0 ? (
            <div className="text-center py-12 px-4 bg-white/40 backdrop-blur-md rounded-3xl border border-dashed border-white/80 text-slate-400 shadow-2xs">
              <Shirt className="w-8 h-8 mx-auto mb-2 opacity-50 text-slate-400" />
              <p className="text-xs font-semibold text-slate-700">No saved designs found yet</p>
              <p className="text-[11px] text-slate-500 mt-0.5">Click the save button above to store your first custom shirt!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {savedDesigns.map((design) => {
                const spec = GARMENT_SPECS.find((g) => g.id === design.shirtBrand) || currentGarment;
                const totalElements = design.frontElements.length + design.backElements.length;

                return (
                  <div
                    key={design.id}
                    className="p-3.5 bg-white/60 backdrop-blur-md border border-white/80 hover:border-indigo-400 hover:bg-white/90 rounded-2xl shadow-2xs transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2">
                          <span
                            style={{ backgroundColor: design.garmentColor.hex }}
                            className="w-4 h-4 rounded-full border border-white/80 shadow-2xs inline-block"
                            title={design.garmentColor.name}
                          />
                          <h4 className="text-xs font-bold text-slate-900 line-clamp-1">
                            {design.title}
                          </h4>
                        </div>
                      </div>

                      <div className="space-y-1 text-[10px] text-slate-500">
                        <div className="flex items-center justify-between">
                          <span>{spec.brand} {spec.name.split(' ')[0]}</span>
                          <span className="font-semibold text-slate-700">{totalElements} layers</span>
                        </div>
                        <div className="flex items-center gap-1 text-slate-400">
                          <Clock className="w-3 h-3" />
                          <span>{new Date(design.updatedAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-slate-200/50 flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onDuplicateDesign(design)}
                          title="Duplicate Design"
                          className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-white/80 rounded-lg cursor-pointer transition-colors"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteDesign(design.id)}
                          title="Delete Design"
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          onLoadDesign(design);
                          onClose();
                        }}
                        className="py-1.5 px-3 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl flex items-center gap-1 cursor-pointer transition-all shadow-xs"
                      >
                        Load
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { AlertTriangle } from 'lucide-react';

function ConfirmModal({ title, message, onConfirm, onCancel }) {
  return (
    <div className="confirm-modal animate-backdrop-fade">
      <div className="confirm-modal-content relative overflow-hidden">
        {/* Decorative Alert Accent Indicator */}
        <div className="absolute top-0 left-0 w-full h-1.5 bg-red-500"></div>
        
        <div className="flex gap-4 items-start mb-4">
          <div className="p-3 bg-red-50 dark:bg-red-500/10 rounded-full text-red-500 shrink-0">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <h2>{title}</h2>
            <p className="mt-1">{message}</p>
          </div>
        </div>
        
        <div className="confirm-modal-actions border-t border-slate-100 dark:border-slate-800/80 pt-4">
          <button type="button" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" onClick={onConfirm}>
            Confirm Deletion
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;

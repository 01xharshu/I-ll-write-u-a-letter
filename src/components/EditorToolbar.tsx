import { useState } from 'react';

interface EditorToolbarProps {
  onPreview: () => void;
  onFormat: (format: string) => void;
  isFrontMode: boolean;
  setIsFrontMode: (mode: boolean) => void;
}

export default function EditorToolbar({ onPreview, onFormat, isFrontMode, setIsFrontMode }: EditorToolbarProps) {
  return (
    <div className="neumorphic-toolbar group">
      {/* Front/Back Toggle instead of "Style 01" */}
      <div 
        className="toolbar-dropdown"
        onClick={() => setIsFrontMode(!isFrontMode)}
        title="Toggle between Front Postcard and Main Letter"
      >
        <span>{isFrontMode ? 'Front Card' : 'Main Letter'}</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 9l6 6 6-6" />
        </svg>
      </div>

      <div className="toolbar-divider"></div>

      <button className="toolbar-btn" onClick={() => onFormat('bold')} title="Bold">
        <span className="font-bold text-lg">B</span>
      </button>

      <div className="relative group/italic">
        <button className="toolbar-btn italic-btn" onClick={() => onFormat('italic')} title="Italic">
            <span className="italic text-lg font-serif">I</span>
        </button>
        {/* Tooltip for Italic */}
        <div className="toolbar-tooltip">Italic letters</div>
      </div>

      <button className="toolbar-btn" onClick={() => onFormat('justify')} title="Align">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="12" x2="15" y2="12"></line>
          <line x1="3" y1="18" x2="18" y2="18"></line>
        </svg>
      </button>
    </div>
  );
}

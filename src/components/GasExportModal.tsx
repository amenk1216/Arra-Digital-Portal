import React, { useState } from 'react';
import { generateCodeGs, generateIndexHtml, generateDatabaseSetupDoc } from '../utils/gasGenerator';
import { Code, FileCode, Database, Copy, Check, Download, X, Terminal, ExternalLink } from 'lucide-react';

interface GasExportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GasExportModal: React.FC<GasExportModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'code_gs' | 'index_html' | 'db_guide'>('code_gs');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const codeGs = generateCodeGs();
  const indexHtml = generateIndexHtml();
  const dbGuide = generateDatabaseSetupDoc();

  const getCurrentContent = () => {
    switch (activeTab) {
      case 'code_gs':
        return { content: codeGs, filename: 'Code.gs' };
      case 'index_html':
        return { content: indexHtml, filename: 'Index.html' };
      case 'db_guide':
        return { content: dbGuide, filename: 'Database_Setup_Guide.md' };
    }
  };

  const current = getCurrentContent();

  const handleCopy = () => {
    navigator.clipboard.writeText(current.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([current.content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = current.filename;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div className="bg-slate-900 text-slate-100 rounded-3xl max-w-5xl w-full overflow-hidden shadow-2xl border border-slate-700/60 flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="p-5 bg-slate-950 flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-emerald-500 text-slate-950 rounded-2xl flex items-center justify-center font-black text-xl shadow-md">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="font-extrabold text-lg text-white">
                  Source Code Google Apps Script (GAS)
                </h3>
                <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 text-[10px] font-black px-2 py-0.5 rounded-full uppercase">
                  Siap Deploy
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Salin file Code.gs & Index.html ini untuk dideploy langsung ke Google Apps Script Anda
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-full flex items-center justify-center font-bold text-lg transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Controls & Copy/Download Toolbar */}
        <div className="bg-slate-900/90 px-6 py-3 border-b border-slate-800 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          
          <div className="flex space-x-2 text-xs font-extrabold overflow-x-auto pb-1 sm:pb-0">
            <button
              onClick={() => setActiveTab('code_gs')}
              className={`px-4 py-2 rounded-xl flex items-center space-x-2 transition ${
                activeTab === 'code_gs'
                  ? 'bg-emerald-500 text-slate-950 shadow-md font-black'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Code className="w-4 h-4" />
              <span>1. Code.gs</span>
            </button>

            <button
              onClick={() => setActiveTab('index_html')}
              className={`px-4 py-2 rounded-xl flex items-center space-x-2 transition ${
                activeTab === 'index_html'
                  ? 'bg-blue-500 text-white shadow-md font-black'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <FileCode className="w-4 h-4" />
              <span>2. Index.html</span>
            </button>

            <button
              onClick={() => setActiveTab('db_guide')}
              className={`px-4 py-2 rounded-xl flex items-center space-x-2 transition ${
                activeTab === 'db_guide'
                  ? 'bg-amber-400 text-slate-950 shadow-md font-black'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Database className="w-4 h-4" />
              <span>3. Setup Database</span>
            </button>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-2 justify-end">
            <button
              onClick={handleCopy}
              className="bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold px-4 py-2 rounded-xl border border-slate-700 flex items-center space-x-1.5 transition shadow-sm"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4 text-slate-300" />}
              <span>{copied ? 'Tersalin ke Clipboard!' : `Salin ${current.filename}`}</span>
            </button>

            <button
              onClick={handleDownload}
              className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold px-4 py-2 rounded-xl flex items-center space-x-1.5 transition shadow-sm"
            >
              <Download className="w-4 h-4" />
              <span>Unduh File</span>
            </button>
          </div>

        </div>

        {/* Code View Area */}
        <div className="p-4 bg-slate-950 flex-1 overflow-y-auto font-mono text-xs text-slate-300 leading-relaxed">
          <pre className="whitespace-pre-wrap p-4 bg-slate-900/60 rounded-2xl border border-slate-800 selection:bg-blue-600 selection:text-white">
            {current.content}
          </pre>
        </div>

        {/* Footer Link to Google Apps Script */}
        <div className="p-4 bg-slate-900 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Integrasi penuh Google Sheet database & login email</span>
          </div>

          <a
            href="https://script.google.com/"
            target="_blank"
            rel="noreferrer"
            className="text-yellow-400 hover:underline flex items-center space-x-1 font-bold"
          >
            <span>Buka Google Apps Script ↗</span>
          </a>
        </div>

      </div>
    </div>
  );
};

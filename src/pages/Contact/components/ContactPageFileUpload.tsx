import React, { useState, useRef } from 'react';
import { UploadCloud, X, FileText } from 'lucide-react';

export const ContactPageFileUpload: React.FC = () => {
  const [files, setFiles] = useState<File[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFiles(prev => [...prev, ...Array.from(e.target.files!)]);
    }
  };

  const removeFile = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setFiles(prev => [...prev, ...Array.from(e.dataTransfer.files)]);
    }
  };

  return (
    <div className="bg-white dark:bg-surface-dark p-6 md:p-8 rounded-lg border border-gray-200 dark:border-white/10 shadow-sm transition hover:shadow-md">
      <h2 className="text-xl md:text-2xl font-semibold text-gray-900 dark:text-white mb-6">Attach Supporting Documents</h2>
      
      <div 
        className="w-full border-2 border-dashed border-gray-300 dark:border-slate-700 rounded-md p-6 text-center text-gray-600 dark:text-gray-400 hover:border-blue-500 dark:hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 transition cursor-pointer group"
        onClick={() => fileInputRef.current?.click()}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <input 
          ref={fileInputRef}
          type="file" 
          id="file-upload-input" 
          className="hidden" 
          multiple 
          accept=".pdf,.doc,.docx,.zip,.txt"
          onChange={handleFileChange}
        />
        <div className="flex flex-col items-center justify-center space-y-2">
          <UploadCloud className="w-10 h-10 mb-2 text-gray-400 group-hover:text-blue-500 transition-colors" />
          <p className="font-medium">Drag & drop files here, or <span className="text-blue-600 dark:text-blue-400 underline decoration-dotted">browse</span></p>
          <p className="text-sm">Max file size: 25MB. Accepted formats: PDF, DOC, DOCX, ZIP, TXT.</p>
        </div>
      </div>

      {files.length > 0 && (
        <div className="mt-4 space-y-2" id="file-list">
          {files.map((file, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/50 rounded-md border border-gray-100 dark:border-gray-700">
              <div className="flex items-center gap-3 overflow-hidden">
                <FileText size={18} className="text-blue-500 flex-shrink-0" />
                <span className="text-sm text-gray-800 dark:text-gray-200 truncate">{file.name}</span>
                <span className="text-xs text-gray-500 dark:text-gray-400 flex-shrink-0">({(file.size / 1024).toFixed(2)} KB)</span>
              </div>
              <button 
                type="button" 
                onClick={() => removeFile(index)}
                className="text-gray-400 hover:text-red-500 transition-colors p-1"
                aria-label="Remove file"
              >
                <X size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
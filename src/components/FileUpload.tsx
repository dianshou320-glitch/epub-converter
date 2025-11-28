"use client";

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileType, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  isProcessing: boolean;
}

export function FileUpload({ onFileSelect, isProcessing }: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    setError(null);

    const file = e.dataTransfer.files[0];
    if (file) {
      if (file.name.endsWith('.epub')) {
        onFileSelect(file);
      } else {
        setError('请上传有效的 .epub 文件');
      }
    }
  }, [onFileSelect]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const file = e.target.files?.[0];
    if (file) {
      if (file.name.endsWith('.epub')) {
        onFileSelect(file);
      } else {
        setError('请上传有效的 .epub 文件');
      }
    }
  }, [onFileSelect]);

  return (
    <div className="w-full max-w-xl mx-auto">
      <motion.div
        layout
        className={cn(
          "relative border-2 border-dashed rounded-3xl p-12 transition-colors duration-300 ease-in-out cursor-pointer overflow-hidden",
          isDragging 
            ? "border-primary bg-primary/5" 
            : "border-white/10 hover:border-white/20 bg-white/5",
          isProcessing && "opacity-50 pointer-events-none"
        )}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => document.getElementById('file-input')?.click()}
      >
        <input
          id="file-input"
          type="file"
          accept=".epub"
          className="hidden"
          onChange={handleFileInput}
        />

        <div className="flex flex-col items-center justify-center text-center space-y-4 relative z-10">
          <div className={cn(
            "p-4 rounded-full transition-all duration-300",
            isDragging ? "bg-primary/20 text-primary" : "bg-white/5 text-gray-400"
          )}>
            <Upload className="w-8 h-8" />
          </div>
          
          <div className="space-y-2">
            <h3 className="text-xl font-semibold text-white">
              {isDragging ? "放到这里" : "上传 EPUB"}
            </h3>
            <p className="text-sm text-gray-400">
              拖放文件或点击选择
            </p>
          </div>
        </div>

        {/* Background Gradient Animation */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-primary/5 to-purple-500/5 opacity-0 transition-opacity duration-500"
          animate={{ opacity: isDragging ? 1 : 0 }}
        />
      </motion.div>

      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-4 p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center gap-3 text-red-400"
          >
            <AlertCircle className="w-5 h-5" />
            <span className="text-sm font-medium">{error}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

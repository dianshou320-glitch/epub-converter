"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, CheckCircle2, RefreshCw, FileArchive, ChevronLeft, ChevronRight } from 'lucide-react';
import { ConversionResult } from '@/lib/epub-parser';
import JSZip from 'jszip';

interface ResultCardProps {
  result: ConversionResult;
  onReset: () => void;
}

export function ResultCard({ result, onReset }: ResultCardProps) {
  const [currentChapter, setCurrentChapter] = useState(0);

  const handleDownloadSingle = () => {
    const blob = new Blob([result.markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = result.fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownloadChapters = async () => {
    const zip = new JSZip();
    
    result.chapters.forEach(chapter => {
      zip.file(chapter.fileName, chapter.content);
    });
    
    const zipBlob = await zip.generateAsync({ type: 'blob' });
    const url = URL.createObjectURL(zipBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = result.fileName.replace('.md', '-chapters.zip');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleDownloadCurrentChapter = () => {
    const chapter = result.chapters[currentChapter];
    const blob = new Blob([chapter.content], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = chapter.fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const goToPrevChapter = () => {
    setCurrentChapter(prev => Math.max(0, prev - 1));
  };

  const goToNextChapter = () => {
    setCurrentChapter(prev => Math.min(result.chapters.length - 1, prev + 1));
  };

  const currentChapterData = result.chapters[currentChapter];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-3xl mx-auto"
    >
      <div className="glass-panel rounded-3xl p-8 space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-full bg-green-500/20 text-green-400">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">转换完成！</h3>
              <p className="text-sm text-gray-400">{result.fileName}</p>
            </div>
          </div>
          <button
            onClick={onReset}
            className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white font-medium py-2 px-4 rounded-xl transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>

        {/* Chapter Navigation */}
        <div className="flex items-center justify-between bg-black/20 rounded-xl p-4 border border-white/5">
          <button
            onClick={goToPrevChapter}
            disabled={currentChapter === 0}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-white" />
          </button>
          
          <div className="text-center">
            <p className="text-sm text-gray-400">第 {currentChapter + 1} 章 / 共 {result.chapterCount} 章</p>
            <p className="text-xs text-gray-500 mt-1">{currentChapterData.fileName}</p>
          </div>
          
          <button
            onClick={goToNextChapter}
            disabled={currentChapter === result.chapters.length - 1}
            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Chapter Preview */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentChapter}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="p-4 rounded-xl bg-black/20 border border-white/5 font-mono text-xs text-gray-400 max-h-64 overflow-y-auto"
          >
            {currentChapterData.content.slice(0, 1000)}
            {currentChapterData.content.length > 1000 && '...'}
          </motion.div>
        </AnimatePresence>

        {/* Download Options */}
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={handleDownloadCurrentChapter}
              className="flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3 px-4 rounded-xl transition-colors"
            >
              <Download className="w-4 h-4" />
              下载当前章节
            </button>
            
            <button
              onClick={handleDownloadChapters}
              className="flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white font-medium py-3 px-4 rounded-xl transition-colors"
            >
              <FileArchive className="w-4 h-4" />
              全部章节 (ZIP)
            </button>
          </div>
          
          <button
            onClick={handleDownloadSingle}
            className="w-full flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white font-medium py-2 px-4 rounded-xl transition-colors text-sm"
          >
            <Download className="w-4 h-4" />
            下载完整文件
          </button>
        </div>
      </div>
    </motion.div>
  );
}

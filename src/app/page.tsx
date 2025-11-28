"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { FileUpload } from '@/components/FileUpload';
import { ResultCard } from '@/components/ResultCard';
import { EpubParser, ConversionResult } from '@/lib/epub-parser';

export default function Home() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<ConversionResult | null>(null);

  const handleFileSelect = async (file: File) => {
    setIsProcessing(true);
    try {
      // Small delay for UX to show the loading state
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const parser = new EpubParser();
      const conversionResult = await parser.parse(file);
      setResult(conversionResult);
    } catch (error) {
      console.error('Conversion failed:', error);
      alert('转换失败，请确保这是一个有效的 EPUB 文件。');
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-[#0a0a0a] to-black flex flex-col items-center justify-center p-6 relative overflow-hidden">
      
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-primary/5 blur-[100px] rounded-full" />
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-purple-500/5 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto space-y-12">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center space-y-4"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-primary mb-4">
            <Sparkles className="w-3 h-3" />
            <span>本地处理</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white">
            EPUB 转 <span className="text-gradient">Markdown</span>
          </h1>
          
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            将电子书快速转换为干净、可编辑的 Markdown 文件。
            安全、快速、完全免费。
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="relative min-h-[400px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div
                key="upload"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
                className="w-full"
              >
                <FileUpload 
                  onFileSelect={handleFileSelect} 
                  isProcessing={isProcessing} 
                />
                
                {isProcessing && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-8 flex flex-col items-center gap-3"
                  >
                    <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                    <p className="text-sm text-gray-400 animate-pulse">正在转换中...</p>
                  </motion.div>
                )}
              </motion.div>
            ) : (
              <ResultCard 
                key="result" 
                result={result} 
                onReset={() => setResult(null)} 
              />
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <motion.footer 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center text-sm text-gray-600 pt-12"
        >
          <p>为作家和开发者设计</p>
        </motion.footer>
      </div>
    </main>
  );
}

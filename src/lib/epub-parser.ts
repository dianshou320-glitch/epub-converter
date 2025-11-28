import JSZip from 'jszip';
import TurndownService from 'turndown';

export interface ChapterFile {
  fileName: string;
  content: string;
}

export interface ConversionResult {
  fileName: string;
  markdown: string;
  chapters: ChapterFile[];
  chapterCount: number;
}

export class EpubParser {
  private zip: JSZip;
  private turndown: TurndownService;

  constructor() {
    this.zip = new JSZip();
    this.turndown = new TurndownService({
      headingStyle: 'atx',
      codeBlockStyle: 'fenced',
      hr: '---',
    });
  }

  async parse(file: File): Promise<ConversionResult> {
    const arrayBuffer = await file.arrayBuffer();
    const content = await this.zip.loadAsync(arrayBuffer);

    // 1. Find the OPF file path from META-INF/container.xml
    const containerXml = await content.file('META-INF/container.xml')?.async('text');
    if (!containerXml) throw new Error('Invalid EPUB: container.xml not found');

    const opfPath = this.getOpfPath(containerXml);
    if (!opfPath) throw new Error('Invalid EPUB: OPF path not found');

    // 2. Read the OPF file
    const opfContent = await content.file(opfPath)?.async('text');
    if (!opfContent) throw new Error('Invalid EPUB: OPF file not found');

    // 3. Parse OPF to get spine and manifest
    const { spine, manifest } = this.parseOpf(opfContent);

    // 4. Resolve relative paths
    const opfDir = opfPath.split('/').slice(0, -1).join('/');
    
    const bookTitle = file.name.replace('.epub', '');
    let fullMarkdown = `# ${bookTitle}\n\n`;
    
    // Collect all content first
    let allContent = '';
    for (const id of spine) {
      const href = manifest[id];
      if (!href) continue;

      const fullPath = opfDir ? `${opfDir}/${href}` : href;
      const htmlContent = await content.file(fullPath)?.async('text');
      
      if (htmlContent) {
        const markdown = this.turndown.turndown(htmlContent);
        allContent += markdown + '\n\n';
      }
    }

    // Split content by chapters (h1 or h2 headings)
    const chapters = this.splitIntoChapters(allContent, bookTitle);
    fullMarkdown += allContent;

    return {
      fileName: file.name.replace('.epub', '.md'),
      markdown: fullMarkdown,
      chapters,
      chapterCount: chapters.length
    };
  }

  private splitIntoChapters(content: string, bookTitle: string): ChapterFile[] {
    const chapters: ChapterFile[] = [];
    
    // Split by h1 headings (# Title)
    const h1Splits = content.split(/^# (.+)$/gm);
    
    if (h1Splits.length > 1) {
      // Has h1 headings
      for (let i = 1; i < h1Splits.length; i += 2) {
        const title = h1Splits[i].trim();
        const chapterContent = h1Splits[i + 1] || '';
        
        if (chapterContent.trim()) {
          const fileName = this.sanitizeFileName(title, chapters.length + 1);
          chapters.push({
            fileName,
            content: `# ${title}\n\n${chapterContent.trim()}`
          });
        }
      }
    } else {
      // No h1 headings, try h2 headings (## Title)
      const h2Splits = content.split(/^## (.+)$/gm);
      
      if (h2Splits.length > 1) {
        for (let i = 1; i < h2Splits.length; i += 2) {
          const title = h2Splits[i].trim();
          const chapterContent = h2Splits[i + 1] || '';
          
          if (chapterContent.trim()) {
            const fileName = this.sanitizeFileName(title, chapters.length + 1);
            chapters.push({
              fileName,
              content: `## ${title}\n\n${chapterContent.trim()}`
            });
          }
        }
      } else {
        // No clear chapter structure, split by size (every ~50KB)
        const chunkSize = 50000; // 50KB per chapter
        const contentLength = content.length;
        let chapterNum = 1;
        
        for (let i = 0; i < contentLength; i += chunkSize) {
          const chunk = content.slice(i, i + chunkSize);
          if (chunk.trim()) {
            chapters.push({
              fileName: `第${chapterNum}部分.md`,
              content: chunk.trim()
            });
            chapterNum++;
          }
        }
      }
    }

    return chapters.length > 0 ? chapters : [{
      fileName: `${bookTitle}.md`,
      content: content
    }];
  }

  private sanitizeFileName(title: string, index: number): string {
    // Keep Chinese characters, remove only problematic special characters
    let fileName = title
      .replace(/[<>:"/\\|?*]/g, '') // Remove Windows invalid filename characters
      .replace(/\s+/g, '-')
      .trim()
      .slice(0, 80); // Increase length limit for Chinese characters
    
    if (!fileName) {
      fileName = `第${index}章`;
    }
    
    return `${fileName}.md`;
  }

  private getOpfPath(containerXml: string): string | null {
    const parser = new DOMParser();
    const doc = parser.parseFromString(containerXml, 'application/xml');
    const rootfile = doc.querySelector('rootfile');
    return rootfile?.getAttribute('full-path') || null;
  }

  private parseOpf(opfContent: string): { spine: string[], manifest: Record<string, string> } {
    const parser = new DOMParser();
    const doc = parser.parseFromString(opfContent, 'application/xml');
    
    // Parse Manifest (ID -> Href)
    const manifest: Record<string, string> = {};
    const items = doc.querySelectorAll('manifest > item');
    items.forEach(item => {
      const id = item.getAttribute('id');
      const href = item.getAttribute('href');
      if (id && href) {
        manifest[id] = href;
      }
    });

    // Parse Spine (Ordered IDs)
    const spine: string[] = [];
    const itemrefs = doc.querySelectorAll('spine > itemref');
    itemrefs.forEach(item => {
      const idref = item.getAttribute('idref');
      if (idref) {
        spine.push(idref);
      }
    });

    return { spine, manifest };
  }
}

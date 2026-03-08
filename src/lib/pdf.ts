import * as pdfjsLib from 'pdfjs-dist';
// @ts-ignore - Vite handles this import
import pdfWorker from 'pdfjs-dist/build/pdf.worker.mjs?url';

// Use local worker for better reliability
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

export async function extractTextFromPDF(file: File): Promise<string> {
  try {
    const arrayBuffer = await file.arrayBuffer();
    
    // Initialize the document
    const loadingTask = pdfjsLib.getDocument({ 
      data: arrayBuffer,
      // Some environments have issues with workers, so we try to be flexible
      useWorkerFetch: false, 
      isEvalSupported: false,
    });
    
    const pdf = await loadingTask.promise;
    let fullText = '';

    for (let i = 1; i <= pdf.numPages; i++) {
      try {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items
          .map((item: any) => {
            if (typeof item.str === 'string') return item.str;
            return '';
          })
          .join(' ');
        fullText += pageText + '\n\n';
      } catch (pageErr) {
        console.warn(`Failed to extract text from page ${i}:`, pageErr);
        continue;
      }
    }

    if (!fullText.trim()) {
      throw new Error('No text could be extracted. The PDF might be scanned or protected.');
    }

    return fullText;
  } catch (error: any) {
    console.error('PDF Extraction Error:', error);
    
    if (error.name === 'PasswordException') {
      throw new Error('This PDF is password protected and cannot be read.');
    }
    
    if (error.name === 'InvalidPDFException') {
      throw new Error('The file is not a valid PDF.');
    }

    throw new Error(error.message || 'An unexpected error occurred while reading the PDF.');
  }
}

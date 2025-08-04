import { Injectable, signal, inject } from '@angular/core';
import { ToastService } from './toast.service';

export interface DownloadState {
    isDownloading: boolean;
    fileName?: string;
}

@Injectable({
    providedIn: 'root'
})
export class FileDownloadService {
    private toastService = inject(ToastService);
    private downloadState = signal<DownloadState>({ isDownloading: false });

    getDownloadState() {
        return this.downloadState.asReadonly();
    }

    /**
     * Downloads a file from the specified URL
     * @param url - The URL to download the file from
     * @param filename - Optional filename for the downloaded file
     */
    async downloadFile(url: string, filename?: string): Promise<void> {
        const finalFilename = filename || 'download';

        // Set downloading state
        this.downloadState.set({ isDownloading: true, fileName: finalFilename });

        try {
            // Create a hidden link element
            const link = document.createElement('a');
            link.href = url;
            link.download = finalFilename;
            link.target = '_blank';
            link.style.display = 'none';

            // Append to body, click, and remove
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);

            // Simulate download completion after a short delay
            // In a real scenario, you might want to track the actual download
            setTimeout(() => {
                this.downloadState.set({ isDownloading: false });
                this.toastService.success(`📥 Download complete! ${finalFilename}`);
            }, 1000);

        } catch (error) {
            this.downloadState.set({ isDownloading: false });
            this.toastService.error('❌ Download failed. Please try again.');
            console.error('Download error:', error);
        }
    }

    /**
     * Downloads the sample PDF file
     */
    downloadSamplePdf(): void {
        const url = 'http://localhost:8080/api/download/sample.pdf';
        this.downloadFile(url, 'sample.pdf');
    }

    /**
     * Opens a file in a new tab/window
     * @param url - The URL to open
     */
    openFileInNewTab(url: string): void {
        try {
            window.open(url, '_blank');
            this.toastService.info('📄 PDF opened in new tab');
        } catch (error) {
            this.toastService.error('❌ Failed to open PDF. Please try again.');
            console.error('Open file error:', error);
        }
    }

    /**
     * Opens the sample PDF file in a new tab
     */
    viewSamplePdf(): void {
        const url = 'http://localhost:8080/api/view/sample.pdf';
        this.openFileInNewTab(url);
    }
}

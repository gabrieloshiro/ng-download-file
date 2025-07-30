import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class FileDownloadService {

    constructor() { }

    /**
     * Downloads a file from the specified URL
     * @param url - The URL to download the file from
     * @param filename - Optional filename for the downloaded file
     */
    downloadFile(url: string, filename?: string): void {
        const link = document.createElement('a');
        link.href = url;
        link.download = filename || 'download';
        link.target = '_blank';

        // Append to body, click, and remove
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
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
        window.open(url, '_blank');
    }

    /**
     * Opens the sample PDF file in a new tab
     */
    viewSamplePdf(): void {
        const url = 'http://localhost:8080/api/view/sample.pdf';
        this.openFileInNewTab(url);
    }
}

import { Component, signal, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FileDownloadService } from './file-download.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ng-download-file');
  private fileDownloadService = inject(FileDownloadService);

  onDownloadFile(): void {
    this.fileDownloadService.downloadSamplePdf();
  }

  onViewFile(): void {
    this.fileDownloadService.viewSamplePdf();
  }
}

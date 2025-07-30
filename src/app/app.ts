import { Component, signal } from '@angular/core';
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

  constructor(private fileDownloadService: FileDownloadService) { }

  onDownloadFile(): void {
    this.fileDownloadService.downloadSamplePdf();
  }

  onViewFile(): void {
    this.fileDownloadService.viewSamplePdf();
  }
}

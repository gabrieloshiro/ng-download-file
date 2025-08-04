import { Component, signal, inject, computed } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FileDownloadService } from './file-download.service';
import { ToastComponent } from './toast.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ToastComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ng-download-file');
  private fileDownloadService = inject(FileDownloadService);

  protected downloadState = this.fileDownloadService.getDownloadState();
  protected isDownloading = computed(() => this.downloadState().isDownloading);

  onDownloadFile(): void {
    if (!this.isDownloading()) {
      this.fileDownloadService.downloadSamplePdf();
    }
  }

  onViewFile(): void {
    this.fileDownloadService.viewSamplePdf();
  }
}

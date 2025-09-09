import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, inject, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
 
@Component({
  selector: 'app-home',
  imports:[CommonModule],
  standalone: true,
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home {
  private router = inject(Router);
  private http = inject(HttpClient);
 
  @ViewChild('fileInput') fileInput!: ElementRef<HTMLInputElement>;
 
  uploadedFiles: string[] = []; // To store uploaded file names
  uploadMessage: string = '';   // To show success/error message
 
  triggerFileInput() {
    this.fileInput.nativeElement.click();
  }
 
  onFileSelected(event: any) {
    const files: FileList = event.target.files;
    if (files.length === 0) return;
 
    this.uploadedFiles = []; // Reset list
    this.uploadMessage = ''; // Reset message
 
    const formData = new FormData();
    for (let i = 0; i < files.length; i++) {
      formData.append('files', files[i], files[i].name);
      this.uploadedFiles.push(files[i].name); // Store file name for display
    }
 
    this.http.post('http://localhost:5000/upload', formData).subscribe(
      (response) => {
        this.uploadMessage = 'PDF(s) uploaded successfully!';
        console.log('Upload successful', response);
      },
      (error) => {
        this.uploadMessage = 'Error uploading PDF(s). Please try again.';
        console.error('Upload error', error);
      }
    );
  }
 
  logout() {
    this.router.navigateByUrl('/login');
  }
}
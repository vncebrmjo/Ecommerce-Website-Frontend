import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, map, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ApiErrorResponseModel } from '../models/api-error-response.model';

interface CloudinaryUploadResponse {
  secure_url: string;
}

interface CloudinaryErrorBody {
  error?: { message?: string };
}

@Injectable({
  providedIn: 'root',
})
export class CloudinaryService {
  private readonly http = inject(HttpClient);
  private readonly uploadUrl =
    `https://api.cloudinary.com/v1_1/${environment.cloudinary.cloudName}/image/upload`;

  // Uploads straight to Cloudinary and emits the https URL to store in your API.
  // ApiInterceptor skips this call (not your API), so no Authorization header is sent.
  uploadImage(file: File): Observable<string> {
    const body = new FormData();
    body.append('file', file);
    body.append('upload_preset', environment.cloudinary.uploadPreset);

    return this.http.post<CloudinaryUploadResponse>(this.uploadUrl, body).pipe(
      map((res) => res.secure_url),
      catchError((err: HttpErrorResponse) => {
        // Reshape into your ApiErrorResponseModel so ApiErrorResponseService works as-is
        const apiError: ApiErrorResponseModel = {
          status: err.status,
          title: 'Image upload failed',
          detail: (err.error as CloudinaryErrorBody | null)?.error?.message ?? err.message,
        };
        return throwError(() => apiError);
      })
    );
  }
}

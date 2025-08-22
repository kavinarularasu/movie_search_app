import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiKeyService {
  public omdbApiKey = '25dcf407'; 

  getOmdbApiKey(): string {
    return this.omdbApiKey;
  }
}

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Movie } from '../movie-search/models/movie.model';
import { ApiKeyService } from './api-key.service';

@Injectable({
  providedIn: 'root'
})
export class MovieService {
  private omdbApiUrl = 'http://www.omdbapi.com/';

  constructor(private http: HttpClient, private apiKeyService: ApiKeyService) {}

  // Search movies by title
  searchMovies(query: string): Observable<Movie[]> {
    return this.http.get<any>(this.omdbApiUrl, {
      params: { apikey: this.apiKeyService.getOmdbApiKey(), s: query }
    }).pipe(
      map(response => response.Search || [])
    );
  }

  
  getMovieDetails(imdbID: string): Observable<Movie> {
    return this.http.get<Movie>(this.omdbApiUrl, {
      params: { apikey: this.apiKeyService.getOmdbApiKey(), i: imdbID, plot: 'full' }
    });
  }
}

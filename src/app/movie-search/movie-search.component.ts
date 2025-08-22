import { Component, OnInit } from '@angular/core';
import { Movie } from './models/movie.model';
import { MovieService } from '../services/movie.service';

@Component({
  selector: 'app-movie-search',
  templateUrl: './movie-search.component.html',
  styleUrls: ['./movie-search.component.css']
})
export class MovieSearchComponent implements OnInit {
  searchQuery: string = '';
  movies: Movie[] = [];
  selectedMovie: Movie | null = null;
  isLoading: boolean = false;
  error: string | null = null;

  constructor(private movieService: MovieService) {}

  ngOnInit(): void {}

  searchMovies(): void {
    if (!this.searchQuery.trim()) return;

    this.isLoading = true;
    this.error = null;
    this.selectedMovie = null;

    this.movieService.searchMovies(this.searchQuery).subscribe({
      next: (movies) => {
        this.movies = movies || [];
        this.isLoading = false;
      },
      error: (err) => {
        this.error = 'Failed to fetch the movie!';
        this.isLoading = true;
        console.error(err);
      }
    });
  }

  getMovieDetails(imdbID: string): void {
    this.isLoading = true;
    this.error = null;
    
    this.movieService.getMovieDetails(imdbID).subscribe({
      next: (movieDetails) => {
        this.selectedMovie = movieDetails;
        this.isLoading = false;
      },
      error: (err) => {
        this.error = 'Failed to fetch movie details. Please try again.';
        this.isLoading = false;
        console.error(err);
      }
    });
  }

  getPosterUrl(): string {
    return 'https://via.placeholder.com/500x750?text=No+Poster';
  }
}

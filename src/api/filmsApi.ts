import axios from 'axios';
import type { MoviesResponse, MovieResponse } from '../types/Movie';

const api = axios.create({
  baseURL: 'https://www.omdbapi.com/',
  params: {
    apikey: 'ee102b9b',
  },
});

export const fetchMovies = async (
  title: string,
  page: number,
  type: string
): Promise<MoviesResponse> => {
  const response = await api.get<MoviesResponse>('', {
    params: {
      s: title,
      page,
      type,
    },
  });

  return response.data;
};

export const fetchMovieId = async (
  movieId: string
): Promise<MovieResponse> => {
  const response = await api.get<MovieResponse>('', {
    params: {
      i: movieId,
    },
  });

  return response.data;
};


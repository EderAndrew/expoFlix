import { api } from "./api";

export const getMovies = async () => {
  const response = await api.get("/movie/popular");
  return response.data.results;
};

export const getMovieDetail = async (id: string) => {
  const response = await api.get(`/movie/${id}`);
  return response.data;
};

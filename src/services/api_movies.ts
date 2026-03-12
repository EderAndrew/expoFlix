import { api } from "./api";

//CORRIJA AS FUNÇÕES DA API.
//EXPORTE AS DUAS FUNÇÕES
//CORRIJA O async/await
const getMovies = async () => {
  const response = await api.get("/movie/popular");
  return response.data.results;
};

const getMovieDetail = async (id: string) => {
  const response = api.get(`/movie/${id}`);
  return response.data;
};

import { GetMoviesParams, GetMoviesResponse, Movie } from "@/types/movies";
import { serverApi } from "./serverConfig";

export async function getAllMovies(userParams:GetMoviesParams) {
    const params = {
        ...userParams,
    }

    const result = await serverApi.get<GetMoviesResponse>('/public/movies', { params })
    
    return result.data
}

export async function getMovieId(movieId:string) {
    const result = await serverApi.get<{
        item: Movie,
    }>(`/public/movies/${movieId}`)

    return result.data;
}
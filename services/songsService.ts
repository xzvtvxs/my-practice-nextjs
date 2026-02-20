import { GetSongsParams, GetSongsResponses, Song } from "@/types/songs";
import { serverApi } from "./serverConfig";

export async function getSongs(userParams:GetSongsParams) {
    const params = {
        ...userParams,
    }

    const result = await serverApi.get<GetSongsResponses>('/public/songs', { params });

    return result.data;
}

export async function getSongId(songId:string) {
    const result = await serverApi.get<{
        item: Song,
    }>(`/public/songs/${songId}`);

    return result.data;
}

export async function deleteSongById(songId:string) {
    await serverApi.delete(`/public/songs/${songId}`);
}
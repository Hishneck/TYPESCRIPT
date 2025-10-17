import type { ITrack } from "./music.types"

const audioElement = document.getElementById('audio') as HTMLAudioElement | null
const progressBar = document.querySelector('.progress') as HTMLDivElement | null
interface ISpotidyResponse {
    tracks: ITrack[]
}

export async function fetchTracks(): Promise<ITrack[]>{
    const response = await fetch('/api/tracks')
    const data = await response.json() as ISpotidyResponse

    return data.tracks
}
import type { IBase, ITrack, TId } from "./music.types";
import type { IPlaylist } from "./playlist.types";

function updateTrack(trackId: TId,data: Partial<Omit<ITrack, keyof IBase>>): void{
    console.log('Updating track:', trackId, data);
}

interface IUser {
    name?: string
    age?: number
    city?: string
}

export type TUserProfile = Required<IUser>
export type TMainUserProfile = Pick<TUserProfile, 'name' | 'age'>

type TUserDictionary = Record<string, string>

const userDict: TUserDictionary={
    id1: 'Alice',
    id2: 'Bob',
}

export type LockPlayList = Readonly<IPlaylist>
type TUpdateTrackResponse = ReturnType<typeof updateTrack>
type TUpdateTrackParams = Parameters<typeof updateTrack>
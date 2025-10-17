import type { ITrack } from "./music.types"

type ExtractArrayType<T> = T extends (infer U)[]? U : never

type TrackType = ExtractArrayType<ITrack[]>

// type Optional<T>={
//     [K in keyof T]?: T[K]
// }

// type Nullabel<T> = {
//     [K in keyof T]: T[K] | null
// }
// type TrackDraft = Optional<ITrack>
// type TrackUpdate = Nullabel<ITrack>

// type Getters<T>={
//     [K in keyof T as `get${Capitalize<string&K>}`]:()=>T[K]
// }

// type TrackGetters = Getters<ITrack>
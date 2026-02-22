import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Score {
    height: bigint;
    caller: Principal;
}
export interface backendInterface {
    getLeaderboard(): Promise<Array<Score>>;
    getScore(): Promise<bigint>;
    saveScore(height: bigint): Promise<void>;
}

import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Minutes = bigint;
export interface AppUsage {
    appName: string;
    totalDuration: bigint;
}
export interface ScreenTimeSession {
    startTime: TimeStamp;
    duration: Minutes;
    endTime: TimeStamp;
    appName: AppName;
}
export type AppName = string;
export interface FocusSession {
    startTime: TimeStamp;
    duration: Minutes;
    endTime: TimeStamp;
    sessionType: SessionType;
    completed: boolean;
    blockedApps: Array<AppName>;
}
export type TimeStamp = bigint;
export enum SessionType {
    focusMode = "focusMode",
    studyMode = "studyMode"
}
export interface backendInterface {
    completeFocusSession(sessionType: SessionType, startTime: TimeStamp, blockedApps: Array<AppName>): Promise<FocusSession>;
    getCompletedFocusSessions(): Promise<Array<FocusSession>>;
    getTopApps(): Promise<Array<AppUsage>>;
    isAppLimitExceeded(appName: AppName): Promise<boolean>;
    setAppLimit(appName: AppName, dailyLimit: Minutes): Promise<void>;
    startFocusSession(sessionType: SessionType, duration: Minutes, blockedApps: Array<AppName>): Promise<TimeStamp>;
    startScreenTimeSession(appName: AppName): Promise<TimeStamp>;
    stopScreenTimeSession(appName: AppName, startTime: TimeStamp): Promise<ScreenTimeSession>;
}

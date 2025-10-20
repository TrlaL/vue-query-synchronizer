import { LocationQuery } from "vue-router";
import { DetailedFingerprint } from "./types";
export declare function isObject(obj: any): boolean;
export declare function arraysMatch(arr1: any[], arr2: any[]): boolean;
export declare function queryFingerprint(query: LocationQuery): {
    fingerprint: string;
    detailedFingerprint: DetailedFingerprint;
};

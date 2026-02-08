import { PkceParams } from '../types';
export declare function generateCodeVerifier(length?: number): string;
export declare function generateCodeChallenge(verifier: string): string;
export declare function generatePkceParams(verifierLength?: number): PkceParams;
export declare function generateState(length?: number): string;

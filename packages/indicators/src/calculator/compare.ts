import { path } from "../utils";
import { Change as defaultOptions } from "./defaultOptionsForComputation";

export interface CompareOptions {
    readonly basePath: string;
    readonly compareKeys: string[];
    readonly mainKeys: string[];
    readonly sourcePath?: string;
}

export default function () {
    let options: CompareOptions = defaultOptions;

    const calculator = (data: any[]) => {
        const { basePath, mainKeys, compareKeys } = options;

        const base = path(basePath);

        const first = data[0];
        const b = base(first);

        const firsts: any = {};

        const compareData = data.map((d) => {
            const result = {};

            mainKeys.forEach((key) => {
                if (typeof d[key] === "object") {
                    // @ts-ignore
                    result[key] = {};
                    Object.keys(d[key]).forEach((subkey) => {
                        // @ts-ignore
                        resul
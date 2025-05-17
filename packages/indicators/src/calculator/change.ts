import { slidingWindow } from "../utils";
import { Change as defaultOptions } from "./defaultOptionsForComputation";

export interface ChangeOptions {
    readonly sourcePath: string;
    readonly basePath: string;
    readonly mainKeys: string[];
    readonly compareKeys: string[];
}

interface ChangeCalculator {
    (data: any[]): any;
    undefinedLength(): number;
    options(): ChangeOptions;
    options(newOptions: ChangeOptions): ChangeCalculator;
}

export default function () {
    let options: ChangeOptions = defaultOptions;

    const calculator = (data: any[]) => {
        const { sourcePath } = options;

        const algo = slidingWindow()
            .windowSize(2)
  
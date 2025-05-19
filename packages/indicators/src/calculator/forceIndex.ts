import { path, slidingWindow } from "../utils";
import { ForceIndex as defaultOptions } from "./defaultOptionsForComputation";

export interface ForceIndexOptions {
    readonly sourcePath: string;
    readonly volumePath: string;
}

export default function () {
    let options = defaultOptions;

    const calculator = (data: any[]) => {
        const { sourcePath, volumePath } = options;

        const source = path(sourcePath);

        const volume = path(volumePath);

        const forceIndexCalulator = slidingWindow()
     
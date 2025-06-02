import { merge, rebind } from "../utils";
import { sma } from "../calculator";
import { SMAOptions } from "../calculator/sma";
import baseIndicator from "./baseIndicator";

const ALGORITHM_TYPE = "SMA";

interface SMAIndicator {
    (data: any[], options?: { merge: boolean }): any;
    id(): number;
    id(x: number): SMAIndicator;
    accessor(): any;
    accessor(x: any): SMAIndicator;
    stroke(): string | any;
    stroke(x: string | any): SMAIndicator;
    fill(): string | any;
    fill(x: string | any): SMAIndicator;
    echo(): any;
    echo(x: any): SMAIndicator;
    type(): string;
    type(x: string): SMAIndicator;
    merge(): any;
    merge(newMerge: any): SMAIndicator;
    options(): SMAOptions;
    options(newOptions: SMAOptions): SMAIndicator;
}

export default function () {
    const base = baseIndicator()
        .type(ALGOR
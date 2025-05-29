import { atr } from "../calculator";
import { merge, rebind } from "../utils";
import { ATROptions } from "../calculator/atr";
import baseIndicator from "./baseIndicator";

const ALGORITHM_TYPE = "ATR";

interface ATRIndicator {
    (data: any[], options?: { merge: boolean }): any;
    id(): number;
    id(x: number): ATRIndicator;
    accessor(): any;
    accessor(x: any): ATRIndicator;
    stroke(): string | any;
    stroke(x: string | any): ATRIndicator;
    fill(): string | any;
    fill(x: string | any): ATRIndicator;
    echo(): any;
    echo(x: any): ATRIndicator;
    type(): string;
    type(x: string): ATRIndicator;
    merge(): any;
    merge(newMerge: any): ATRIndicator;
    options(): ATROptions;
    options(newOptions: ATROptions): ATRIndicator;
    skipUndefined(): boolean;
    skipUndefined(newSkipUndefined: boolean): ATRIndicator;
}

expo
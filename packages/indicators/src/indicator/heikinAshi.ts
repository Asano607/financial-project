import { heikinAshi } from "../calculator";
import baseIndicator from "./baseIndicator";
import { merge, rebind } from "../utils";

const ALGORITHM_TYPE = "HeikinAshi";

export default function () {
    const base = baseIndicator()
        .type(ALGORITHM_TYPE)
        .accessor((d: any) => d.ha);

    const underlyingAlgorithm = heikinAshi();

    const mergedAlgorithm = merge()
        .algorithm(underlyingAlgorithm)
        .merge((datum: any, i: any) => {
            return { ...datum, ...i };

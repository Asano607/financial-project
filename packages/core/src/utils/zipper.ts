/* an extension to d3.zip so we call a function instead of an array */

import { min } from "d3-array";
import { identity } from "./identity";

interface Zip {
    (...args: any[]): any[];
    combine(): any;
    combine(x: any): Zip;
}

export default function zipper() {
    let combine = identity;

    function zip() {
        const n = arguments.length;
        if (n === 0) {
            return [];
        }
        const m = min(arguments, d3_zipLength) ?? 0;

        const zips = new Array(m);
        for (let i = -1; ++i < m; ) {
        
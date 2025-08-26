import { functor, GenericChartComponent, last } from "@react-financial-charts/core";
import { format } from "d3-format";
import * as React from "react";
import { ToolTipText } from "./ToolTipText";
import { ToolTipTSpanLabel } from "./ToolTipTSpanLabel";

const displayTextsDefault = {
    o: "O: ",
    h: " H: ",
    l: " L: ",
    c: " C: ",
    na: "n/a",
};

export interface OHLCTooltipProps {
    readonly accessor?: (data: any) => any;
    readonly className?: string;
    readonly changeFormat?: (n: number | { valueOf(): number }) => string;
    readonly displayTexts?: {
        o: string;
        h: string;
        l: string;
        c: string;
        na: string;
    };
    readonly displayValuesFor?: (props: OHLCTooltipProps, moreProps: any) => any;
    readonly fontFamily?: string;
    readonly fontSize?: number;
    readonly fontWeight?: number;
    readonly labelFill?: stri
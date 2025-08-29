import { functor, identity, GenericChartComponent, noop, last } from "@react-financial-charts/core";
import { format } from "d3-format";
import * as React from "react";
import { ToolTipText } from "./ToolTipText";
import { ToolTipTSpanLabel } from "./ToolTipTSpanLabel";

export interface SingleValueTooltipProps {
    readonly xDisplayFormat?: (value: number) => string;
    readonly yDisplayFormat?: (value: number) => string;
    readonly xInitDisplay?: string;
    readonly yInitDisplay?: string;
    readonly xLabel?: string;
    readonly yLabel: string;
    readonly labelFill?: string;
    readonly labelFontWeight?: number;
    readonly valueFill?: string;
    readonly origin?: [number, number] | ((width: number, height: number) => [number, number]);
    readonly className?: string;
    readonly fontFamily?: string;

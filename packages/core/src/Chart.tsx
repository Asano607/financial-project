import { ScaleContinuousNumeric } from "d3-scale";
import * as React from "react";
import { ChartCanvasContext, chartCanvasContextDefaultValue, ChartCanvasContextType } from "./ChartCanvas";
import type { ChartConfig } from "./utils/ChartDataUtil";

export type ChartContextType = Omit<ChartCanvasContextType<number | Date>, "chartConfig"> & {
    chartConfig: ChartConfig;
};
export const ChartContext = React.createContext<ChartContextType>({
    ...chartCanvasContextDefaultValue,
    // @ts-ignore
    chartConfig: {},
    chartId: 0,
});

export interface ChartProps {
    readonly flipYScale?: boolean;
    readonly height?: number;
    readonly id: number | string;
    readonly onContextMenu?: (event: React.MouseEvent, moreProps: any) => void;
    readonly onDoubleClick?: (event: React.MouseEvent, moreProps: any) => void;
    readonly origin?: number[] | ((width: number, height: number) => number[]);
    
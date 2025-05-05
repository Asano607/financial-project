import { ScaleContinuousNumeric, ScaleTime } from "d3-scale";
import { pointer, pointers, select } from "d3-selection";
import * as React from "react";

import {
    d3Window,
    getTouchProps,
    MOUSEENTER,
    MOUSELEAVE,
    MOUSEMOVE,
    mousePosition,
    MOUSEUP,
    TOUCHEND,
    TOUCHMOVE,
    touchPosition,
} from "./utils";
import { ChartConfig, getCurrentCharts } from "./utils/ChartDataUtil";

interface EventCaptureProps {
    readonly mouseMove: boolean;
    readonly zoom: boolean;
    readonly pan: boolean;
    readonly panSpeedMultiplier: number;
    readonly focus: boolean;
    readonly useCrossHairStyleCursor?: boolean;
    readonly width: number;
    readonly height: number;
    readonly chartConfig: ChartConfig[];
    readonly xAccessor: any; // func
    readonly xScale: ScaleContinuousNumeric<number, number> | ScaleTime<number, number>;
    readonly disableInteraction: boolean;
    readonly getAllPanConditions: () => 
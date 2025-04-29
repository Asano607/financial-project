import { extent as d3Extent, max, min } from "d3-array";
import { ScaleContinuousNumeric, ScaleTime } from "d3-scale";
import * as React from "react";
import { clearCanvas, functor, head, identity, isDefined, isNotDefined, last, shallowEqual } from "./utils";
import { IZoomAnchorOptions, mouseBasedZoomAnchor } from "./zoom";
import {
    ChartConfig,
    getChartConfigWithUpdatedYScales,
    getCurrentCharts,
    getCurrentItem,
    getNewChartConfig,
} from "./utils/ChartDataUtil";
import { EventCapture } from "./EventCapture";
import { CanvasContainer, ICanvasContexts } from "./CanvasContainer";
import evaluator from "./utils/evaluator";
import type { MoreProps } from "./MoreProps";

const CANDIDATES_FOR_RESET = ["seriesName"];

const shouldResetChart = (thisProps: any, nextProps: any) => {
    return !CANDIDATES_FOR_RESET.every((key) => {
        const result = shallowEqual(thisProps[key], nextProps[key]);
        return result;
    });
};

const getCursorStyle = 
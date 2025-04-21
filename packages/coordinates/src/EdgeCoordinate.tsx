import * as React from "react";

const helper = (props: any) => {
    const { coordinate: displayCoordinate, show, type, orient, edgeAt, hideLine } = props;
    const { fill, fontFamily, fontSize, textFill, lineStroke, arrowWidth } = props;
    const { rectWidth, rectHeight } = props;
    const { x1, y1, x2, y2 } = props;

    if (!show) {
        return null;
    }

    let edgeXRect;
    let edgeYRect;
    let edgeXText;
    let edgeYText;

    if (type === "horizontal") {
        edgeXRect = orient === "right" ? edgeAt + 1 : edgeAt - rectWidth - arrowWidth - 1;
        edgeYRect = y1 - rectHeight / 2;
        edgeXText = orient === "right" ? edgeAt + rectWidth / 2 + arrowWidth : edgeAt - rectWidth / 2 - arrowWidth;
        edgeYText = y1;
    } else {
        edgeXRect = x1 - rectWidth / 2;
        edgeYRect = orient === "bottom" ? edgeAt : edgeAt - rectHeight;
        edgeXText = x1;
        edgeYText = orient === "bottom" ? edgeAt + rectHeight / 2 : edgeAt - rectHeight / 2;
    }

    let coordinateBase;
    let coordinate;
    const textAnchor = "middle";
    if (displayCoordinate !== undefined) {
        coordinateBase = {
            edgeXRect,
            edgeYRect,
            rectHeight,
            rectWidth,
            fill,
            arrowWidth,
        };
        coordinate = {
            edgeXText,
            edgeYText,
            textAnchor,
            fontFamily,
            fontSize,
            textFill,
            displayCoordinate,
        };
    }

    const line = hideLine
        ? undefined
        : {
              stroke: lineStroke,
              x1,
              y1,
              x2,
              y2,
          };
    return {
        coordinateBase,
        coordinate,
        line,
        orient,
    };
};

export interface EdgeCoordinateProps {
    readonly className?: string;
    readonly type: "vertical" | "horizontal";
    readonly coordinate?: any;
    readonly x1: number;
    readonly y1: number;
    r
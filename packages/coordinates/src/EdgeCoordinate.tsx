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
        edgeYText = orient === "bottom" ? edgeAt + rectHeight / 2 : edgeAt - rectHeight / 
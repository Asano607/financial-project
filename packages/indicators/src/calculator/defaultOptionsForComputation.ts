export const BollingerBand = {
    windowSize: 20,
    // source: d => d.close, // "high", "low", "open", "close"
    sourcePath: "close",
    multiplier: 2,
    movingAverageType: "sma",
};

export const ATR = {
    windowSize: 14,
};

export const ForceIndex = {
    sourcePath: "close", // "high", "low", "open", "close"
    volumePath: "volume",
};

export const SmoothedForceIndex = {
    sourcePath: "close", // "high", "low", "open", "close"
    volumePath: "volume",
    smoothingType: "ema",
    smoothingWindow: 13,
};

export const Change = {
    sourcePath: "close", // "high", "low", "open", "close"
    basePath: "close",
    mainKeys: [],
    compareKeys: [],
};

export const Compare = {
    basePath: "close",
    mainKeys: ["open", "high", "low", "close"],
    compareKeys: [],
};

export const ElderRay = {
    windowSize: 13,
    // source: d =
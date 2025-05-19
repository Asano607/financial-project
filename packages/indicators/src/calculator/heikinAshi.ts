import { mappedSlidingWindow } from "../utils";

export default function () {
    let source = (x: any) => x;

    const calculator = (data: any[]) => {
        const algorithm = mappedSlidingWindow()
            .windowSize(2)
            .undefinedValue(
                ({ open, high, low, close }: { open: number; high: number; low: number; close: number }) => {
                    close = (open + high + low + close) / 4;
                    return { open, high, low, close };
                },
            )
            .accumulator(([prev, now]: any) => {
                const { date, volume }
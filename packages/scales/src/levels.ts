/* eslint-disable @typescript-eslint/no-unused-vars */

export interface IFormatters {
    readonly yearFormat: string;
    readonly quarterFormat: string;
    readonly monthFormat: string;
    readonly weekFormat: string;
    readonly dayFormat: string;
    readonly hourFormat: string;
    readonly minuteFormat: string;
    readonly secondFormat: string;
    readonly milliSecondFormat: string;
}

export const defaultFormatters: IFormatters = {
    yearFormat: "%Y",
    quarterFormat: "%b",
    monthFormat: "%b",
    weekFormat: "%e",
    dayFormat: "%e",
    hourFormat: "%H:%M",
    minuteFormat: "%H:%M",
    secondFormat: "%H:%M:%S",
    milliSecondFormat: ".%L",
};

export const levelDefinition = [
    /* 22 */ (d: any, date: Date, i: number) => d.startOfYear && date.getFullYear() % 12 === 0 && "yearFormat",
    /* 21 */ (d: any, date: Date, i: number) => d.startOfYear && date.getFullYear() % 4 === 0 && "year
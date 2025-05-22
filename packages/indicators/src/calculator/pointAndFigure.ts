import { PointAndFigure as defaultOptions } from "./defaultOptionsForComputation";

function createBox(d: any, dateAccessor: any, dateMutator: any) {
    const box = {
        open: d.open,
        fromDate: dateAccessor(d),
        toDate: dateAccessor(d),
        startOfYear: d.startOfYear,
        startOfQuarter: d.startOfQuarter,
        startOfMonth: d.startOfMonth,
        startOfWeek: d.startOfWeek,
    };
    dateMutator(box, dateAccessor(d));
    return box;
}

function updateColumns(columnData: any, dateAccessor: any, dateMutator: any) {
    columnData.forEach(function (d: any) {
        d.startOfYear = false;
        d.startOfQuarter = false;
        d.startOfMonth = false;
        d.startOfWeek = false;

        d.boxes.forEach(function (eachBox: any) {
            if (d.open === undefined) {
                d.open = eachBox.open;
            }
            d.close = eachBox.close;
            d.high = Math.max(d.open, d.close);
            d.low = Math.min(d.open, d.close);

            if (d.fromDate === undefined) {
                d.fromDate = eachBox.fromDate;
            }
            if (d.date === undefined) {
                d.date = eachBox.date;
            }
            d.toDate = eachBox.toDate;

            if (eachBox.startOfYear) {
                d.startOfYear = d.startOfYear || eachBox.startOfYear;
                d.startOfQuarter = eachBox.startOfQuarter;
                d.startOfMonth = eachBox.startOfMonth;
                d.startOfWeek = eachBox.startOfWeek;

                dateMutator(d, dateAccessor(eachBox));
            }
            if (d.startOfQuarter !== true && eachBox.startOfQuarter) {
                d.startOfQuarter = eachBox.startOfQuarter;
                d.startOfMonth = eachBox.startOfMonth;
                d.startOfWeek = eachBox.startOfWeek;
                dateMutator(d, dateAccessor(eachBox));
            }
            if (d.startOfMonth !== true && eachBox.startOfMont
// "03/01/2026, 10.30am" -> Date for 3 Jan 2026 (day/month/year)
export const parseDate = (dateTimeStr: string) => {
    const datePart = dateTimeStr.split(",")[0].trim();
    const [day, month, year] = datePart.split("/");
    return new Date(`${year}/${month}/${day}`);
};
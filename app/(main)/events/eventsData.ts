import type { ImageProps } from "next/image";

export interface EventItem {
    id: number;
    title: string;
    dateTime: string;
    venue: string;
    fellowships: string[];
    description: string;
    images: ImageProps["src"][];
}


export const fellowshipsList = [
    { name: "Adult", bgColour: "#A41216", txtColor: "#FFFFFF" },
    { name: "Young Adult", bgColour: "#37393A", txtColor: "#FFFFFF" },
    { name: "Youth", bgColour: "#254188", txtColor: "#FFFFFF" },
    { name: "Kidz", bgColour: "#A46512", txtColor: "#FFFFFF" },
    { name: "Kidz Jr", bgColour: "#7D12A4", txtColor: "#FFFFFF" },
    { name: "All", bgColour: "#999999", txtColor: "#000000" },
];

export const fellowshipMap: Record<string, string> = {
    Adult: "adult",
    "Young Adult": "ya",
    Youth: "y",
    Kidz: "kidz",
    "Kidz Jr": "kjr",
    All: "",
};

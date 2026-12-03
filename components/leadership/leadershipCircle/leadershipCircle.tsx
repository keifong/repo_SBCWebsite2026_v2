"use client";

import NextImage from "next/image";
import christCenter from "@/public/leadershippg/christcenter.png";
import styles from "./leadershipCircle.module.css";

type Steward = {
    name: string;
    iconImg: string;
};

type Props = {
    stewards: Steward[];
    selected: string;
    onSelect: (name: string) => void;
};

    // ---------------------------------------------
    // Leadership groups
    // ---------------------------------------------

    const pastoral = ["Mike Yu", "Siow Siew Khim"];

    const deacons = [
        "Ng Geok Kwee",
        "David Ng",
        "Lee Yoke Sun",
    ];

    const council1 = [
        "Edmund Chiong",
        "Chia Khai Meng",
        "Goh Ser Chon",
        "Seow Swee Chong",
    ];

    const council2 = [
        "Adelyn Yew",
        "Ronnie Ng",
        "Bao Xi",
        "Swee Heng",
        "Liu Yang",
    ];

export default function LeadershipCircle({
    stewards,
    selected,
    onSelect
}: Props) {

    const getWedgePoints = (
        index: number,
        total: number,
        innerR: number,
        outerR: number
    ) => {
        const angleStart =
            total === 1
                ? Math.PI / 4 - 0.15
                : (index / total) * (Math.PI / 2);

        const angleEnd =
            total === 1
                ? Math.PI / 4 + 0.15
                : ((index + 1) / total) * (Math.PI / 2);

        const cx = 100;
        const cy = 0;

        return {
            x1: cx - Math.cos(angleStart) * outerR,
            y1: cy + Math.sin(angleStart) * outerR,

            x2: cx - Math.cos(angleEnd) * outerR,
            y2: cy + Math.sin(angleEnd) * outerR,

            x3: cx - Math.cos(angleEnd) * innerR,
            y3: cy + Math.sin(angleEnd) * innerR,

            x4: cx - Math.cos(angleStart) * innerR,
            y4: cy + Math.sin(angleStart) * innerR,

            midAngle: (angleStart + angleEnd) / 2,
        };
    };

    const layers = [
        {
            names: pastoral,
            innerR: 22,
            outerR: 35,
        },
        {
            names: deacons,
            innerR: 37,
            outerR: 50,
        },
        {
            names: council1,
            innerR: 52,
            outerR: 64,
        },
        {
            names: council2,
            innerR: 65,
            outerR: 78,
        },
    ];

    // ---------------------------------------------
    // Generate SVG
    // ---------------------------------------------

    const generateSVG = () => {
        let svgContent = "";
        let defs = "";

        layers.forEach(
            ({ names, innerR, outerR }) => {
                names.forEach((name, index) => {
                    const {
                        x1,
                        y1,
                        x2,
                        y2,
                        x3,
                        y3,
                        x4,
                        y4,
                        midAngle,
                    } = getWedgePoints(
                        index,
                        names.length,
                        innerR,
                        outerR
                    );

                    const midR =
                        (innerR + outerR) / 2;

                    const imgSize =
                        (outerR - innerR) * 2;

                    const imgX =
                        100 -
                        Math.cos(midAngle) * midR -
                        imgSize / 2;

                    const imgY =
                        Math.sin(midAngle) * midR -
                        imgSize / 2;

                    const steward = stewards.find(
                        (s) => s.name === name
                    );

                    const isSelected =
                        selected === name;

                    const path = `
                        M ${x1} ${y1}
                        L ${x2} ${y2}
                        L ${x3} ${y3}
                        L ${x4} ${y4}
                        Z
                    `;

                    const patternId = `pattern-${name.replace(
                        /\s/g,
                        ""
                    )}`;

                    if (steward?.iconImg) {
                        defs += `
                            <pattern
                                id="${patternId}"
                                patternUnits="userSpaceOnUse"
                                x="${imgX}"
                                y="${imgY}"
                                width="${imgSize}"
                                height="${imgSize}"
                            >
                                <image
                                    href="${steward.iconImg}"
                                    x="0"
                                    y="0"
                                    width="${imgSize}"
                                    height="${imgSize}"
                                    preserveAspectRatio="xMidYMid slice"
                                />
                            </pattern>
                        `;
                    }

                    svgContent += `
                        <g
                            style="cursor:pointer"
                            data-name="${name}"
                        >
                            <path
                                d="${path}"
                                fill="${
                                    steward?.iconImg
                                        ? `url(#${patternId})`
                                        : "#cccccc"
                                }"
                                stroke="white"
                                stroke-width="0.5"
                                opacity="${
                                    isSelected
                                        ? "0.7"
                                        : "1"
                                }"
                            />

                            ${
                                isSelected
                                    ? `
                                    <path
                                        d="${path}"
                                        fill="#942636"
                                        stroke="white"
                                        stroke-width="0.5"
                                        opacity="0.4"
                                    />
                                `
                                    : ""
                            }
                        </g>
                    `;
                });
            }
        );

        return `<defs>${defs}</defs>${svgContent}`;
    };

    const selectedSteward = stewards.find(
        (steward) => steward.name === selected
    );

    return (
        <div className={styles.div_SBCLeadership}>

            <NextImage
                src={christCenter}
                className={styles.imgCC}
                alt="Christ Center"
            />

            {stewards.length > 0 && (
                <svg
                    className={styles.svg_quarterCircle}
                    viewBox="0 0 100 100"
                    preserveAspectRatio="none"
                    xmlns="http://www.w3.org/2000/svg"
                    onClick={(e) => {
                        const target = (
                            e.target as Element
                        ).closest("[data-name]");

                        if (target) {
                            onSelect(
                                target.getAttribute("data-name") || ""
                            );
                        }
                    }}
                    dangerouslySetInnerHTML={{
                        __html: generateSVG()
                    }}
                />
            )}

            <div className={styles.stewardInfo}>
                {selectedSteward && (
                    <NextImage
                        src={selectedSteward.iconImg.trim()}
                        alt={selectedSteward.name}
                        width={500}
                        height={500}
                    />
                )}
            </div>

        </div>
    );
}
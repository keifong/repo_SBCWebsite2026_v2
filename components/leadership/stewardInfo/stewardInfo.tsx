import NextImage from "next/image";
import brickOutline from "@/public/brickOutlines.png";

import styles from "./stewardInfo.module.css";

type Steward = {
    name: string;
    role: string;
    durationServed: string;
    description: string;
    images?: string[];
};

type Props = {
    steward: Steward;
};

export default function StewardInfo({ steward }: Props) {

    return (
        <div className={styles.div_stewardInfo_mn}>

            <div className="div_row">

                <div className={`div_column ${styles.div_info_mn}`}>

                    <h2>{steward.name}</h2>

                    <h4>{steward.role}</h4>

                    <p>{steward.durationServed}</p>

                    <p>{steward.description}</p>

                </div>

                <div className={styles.div_stewardCarousel}>
                    {steward.images?.[0] && (
                        <NextImage
                            src={steward.images[0]}
                            className={styles.img_stewInDes_mn}
                            alt={steward.name}
                            width={300}
                            height={300}
                        />
                    )}
                </div>

            </div>

            <NextImage
                src={brickOutline}
                className={styles.img_leaderBo1}
                alt="Leader Board"
            />

        </div>
    );
}
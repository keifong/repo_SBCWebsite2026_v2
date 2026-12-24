"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import brickWall from "@/public/brickWall.png";
import brickOutline from "@/public/brickOutlines.png";

const LeadershipCircle = dynamic(
    () => import("@/components/leadership/leadershipCircle/leadershipCircle"),
    {
        loading: () => (
            <div className="loading_screen">
                <h2>Loading leadership circle...</h2>
            </div>
        )
    }
);

const StewardInfo = dynamic(
    () => import("@/components/leadership/stewardInfo/stewardInfo"),
    {
        loading: () => (
            <div className="loading_screen">
                <h2>Loading steward information...</h2>
            </div>
        )
    }
);


import styles from "./leadership.module.css";

type Steward = {
    name: string;
    role: string;
    durationServed: string;
    description: string;
    iconImg: string;
    images?: string[];
};

export default function LeadershipNew() {

    const [selected, setSelected] = useState("Mike Yu");
    const [stewards, setStewards] = useState<Steward[]>([]);

    const [loading, setLoading] = useState(true);

    // Fetch leadership data
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await fetch("/api/leadership");
                const data = await response.json();

                setStewards(data);

                if (data.length > 0) {
                    setSelected("Mike Yu");
                }

            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    const selectedSteward = stewards.find(
        (steward) => steward.name === selected
    );

    if (loading) {
        return (
            <div className="loading_screen">
                <h2>Loading...</h2>
            </div>
        );
    }

    return (
        <div className={styles.div_wrapper}>
            
            <div className={`div_row ${styles.div_leadershipHeader}`}>
                <h1 className={styles.h1_leadership}>
                    Leadership Stewards
                </h1>
                {/* <Image
                        src={brickWall}
                        className={styles.bo_events}
                        alt="Brick wall"
                        width={100}
                        height={100}
                    /> */}
            </div>

            <div className={styles.div_leadershipStage}>

                <LeadershipCircle
                    stewards={stewards}
                    selected={selected}
                    onSelect={setSelected}
                />

                {selectedSteward && (
                    <StewardInfo steward={selectedSteward} />
                )}

            </div>

        </div>
    );
}
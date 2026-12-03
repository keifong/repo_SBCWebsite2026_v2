import Image from "next/image";
import Link from "next/link";
import Button from "@/components/button/button";
import imgCross from "../public/landingPg/crossNew.jpg";
import NavBarBlack from "../public/churchLogo/sbc_logoBlack.png";
import styles from "./landing.module.css";

function Landing() {
  return (
    <div className={styles.div_content}>
      <div className={styles.div_imgWrap}>
        <Image
          className={styles.imgChurchCross}
          src={imgCross}
          alt="Church Cross"
          fill
          priority
        />
      </div>

      <div className={`div_flexColumn ${styles.div_welcome}`}>
        <Image
          src={NavBarBlack}
          className={styles.img_landingLogo}
          alt="Singapore Baptist Church"
          width={300}
          height={50}
        />
        <p className={styles.welcome}>Hello there!</p>
        <p className={styles.description}>
          Welcome to a family of practicing believers. Saved by the grace of the
          Lord Jesus Christ, we in turn extend our hand to you.
        </p>
        <Link className={styles.btn_enter} href="/home">
          <Button title="Enter" />
        </Link>
      </div>
    </div>
  );
}

export default Landing;

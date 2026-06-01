import React from "react";
import { ArrowUpRight, Download } from "lucide-react";
import global from "@/theme/global/global.module.scss";
import styles from "./Intro.module.scss";
import { PROFILE } from "@/utilities/portfolio.constant";
import { UTILITY_CONSTANT } from "@/utilities/utilityConstant";

const Intro = () => {
  return (
    <div className={`${styles.intro_sec}`}>
      <div className={styles.hero_glow} />
      <div className={`${styles.custom_container} ${global.custom_container}`}>
        <div className={styles.inner_intro_sec}>
          <div className={styles.hero_content}>
            <div className={styles.role_callout}>
              <span className={styles.arrow_icon}>
                <ArrowUpRight size={22} />
              </span>
              <p>
                UI/UX Designer and Frontend Developer Lead building scalable
                user interfaces across React, Next.js, Angular, and Svelte.
              </p>
            </div>
            <a
              href={PROFILE.cvPath}
              download
              className={styles.download_button}
            >
              Download CV
              <Download size={18} />
            </a>
          </div>
          <div className={styles.profile_img}>
            <img
              src={UTILITY_CONSTANT.IMAGE.INTRO.PROFILE_IMAGE}
              alt="profile_Image"
            />
          </div>
        </div>
      </div>
      <div className={styles.loop}>
        <h1>
          <b> AMIT ROY</b>
          <b>
            <i>Senior UI/UX DESIGNER & DEVELOPER Lead</i>
          </b>{" "}
        </h1>
        <h1>
          <b> AMIT ROY</b>
          <b>
            <i>Senior UI/UX DESIGNER & DEVELOPER Lead</i>
          </b>{" "}
        </h1>
        <h1>
          <b> AMIT ROY</b>
          <b>
            <i>Senior UI/UX DESIGNER & DEVELOPER Lead</i>
          </b>{" "}
        </h1>
      </div>
    </div>
  );
};

export default Intro;

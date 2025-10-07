import React from "react";
import global from "@/theme/global/Global.module.scss";
import styles from "./Footer.module.scss";
import Link from "next/link";
import { SocialIconList } from "@/utilities/social.constant";
import { cn } from "@/lib/utils";
import { UTILITY_CONSTANT } from "@/utilities/utilityConstant";
import Image from "next/image";

const Footer = () => {
  const date = new Date();
  const year = date.getFullYear();

  return (
    <footer
      className={cn(
        styles.footer_sec,
        global.padding_block_min,
        "bg-clr_bg_footer"
      )}
    >
      <div className={`${styles.custom_container} ${global.custom_container}`}>
        <div className={`${styles.inner_footer}`}>
          <div className={styles.footer_content}>
            <div className={styles.footer_content_left}>
              <h4 className={`${styles.title} ${global.head1_1}`}>
                Let’s make something amazing together.
              </h4>
              <h4
                className={cn(
                  `${styles.title} ${global.head1_1} text-clr_text_primary_yellow mt-6 md:mt-12`
                )}
              >
                Start by{" "}
                <span className={cn("text-clr_text_primary_yellow underline ")}>
                  saying hello
                </span>
              </h4>
            </div>
            <div className={cn(styles.footer_content_right, 'w-fit text-start')}>
              <Link
                href="mailto:amitroy2383@gmail.com"
                className={cn(
                  global.head1_1,
                  "hover:!text-clr_text_primary_yellow break-words"
                )}
              >
                amitroy2383@gmail.com
              </Link>
              <div className="flex flex-col items-start gap-4 flex-wrap mt-6">
                <Link
                  href="/"
                  className="text-sm hover:!text-clr_text_primary_yellow"
                >
                  Projects
                </Link>
                <Link
                  href="/"
                  className="text-sm hover:!text-clr_text_primary_yellow"
                >
                  About
                </Link>
                <Link
                  href="#skills"
                  className="text-sm hover:!text-clr_text_primary_yellow"
                >
                  Skills
                </Link>
                <Link
                  href="/"
                  className="text-sm hover:!text-clr_text_primary_yellow"
                >
                  Resume
                </Link>
              </div>
            </div>
          </div>
          <div className={styles.social_icon}>
            <h4
              className={cn(
                styles.title,
                global.body2,
                "flex items-center gap-4 flex-wrap"
              )}
            >
              <Link
                href="/"
                className={cn(
                  styles.logo,
                  "flex items-center relative py-3 z-[100]"
                )}
              >
                <Image
                  src={UTILITY_CONSTANT.IMAGE.COMMON.WHITE_LOGO}
                  alt="logo"
                  width={100}
                  height={64}
                />
              </Link>
              ©{year} Amit Roy. All Rights Reserved.
            </h4>
            <div className={styles.icon_list}>
              {SocialIconList.map((item) => (
                <Link
                  className={`${styles.icon} ${styles[item.name]}`}
                  target={item.target}
                  href={item.url}
                  key={item.ID}
                >
                  {item.socialIcon}
                  <span className="text-sm">{item.name}</span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

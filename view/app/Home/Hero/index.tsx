import React, { FC } from "react";
import styles from "./hero.module.css";
import Link from "next/link";
import Slide from "./Slide";
import { Fingerprint,Calendar } from 'lucide-react'

const Hero: FC = () => {
  return (
    <div className={styles.heroContainer}>
      <div className={styles.textContainer}>
        <h1 data-aos="zoom-in-up">
          Pasteur Rosy Mihigo MBALA{" "}
        </h1>
        <p data-aos="zoom-in-up">
          <span className="material-symbols-outlined">format_quote</span>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolore
          doloremque id ipsam commodi a quod tenetur quos fuga, blanditiis neque
          quisquam ipsum assumenda omnis cupiditate ipsa atque nemo nisi.
          <span className="material-symbols-outlined">format_quote</span>
        </p>
        <div className="flex flex-col md:flex-row gap-1 mt-4 lg:flex sm:items-center lg:justify-start sm:justify-center">
          <div className="display-inline">
            <Link
              href="/biographie"
              className={`${styles.link} ${styles.fill}`}
              data-aos="zoom-in-up"
            >
              <Fingerprint size={24} className="text-white" />
              Lire la biographie du pasteur
            </Link>
          </div>
          <div className="display-inline">
            <Link
              href="https://cal.com/rosy-mihigo/rendez-vous"
              className={`${styles.link} ${styles.empty}`}
              data-aos="zoom-in-up"
              target="_blank"
            >
              <Calendar />
              Prendre rendez-vous
            </Link>
          </div>
        </div>
      </div>
      <div className={styles.imageContainer} data-aos="zoom-in">
        <Slide
          images={[
            "/pasteur-rosy-1.png",
            "/pasteur-rosy-2.png",
            "/pasteur-rosy-3.png",
            "/pasteur-rosy-4.png",
          ]}
        />
      </div>
    </div>
  );
};

export default Hero;

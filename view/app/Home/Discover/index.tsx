import React, { FC } from "react";
import styles from "./discover.module.css";
import Link from "next/link";
import { Presentation, Brain, Trophy, Users, Headphones } from 'lucide-react';

const Discover: FC = () => {
  return (
    <div className={styles.gridContainer}>
      <Link
        className={styles.gridItem}
        href="enseignement"
        data-aos="flip-left"
      >
        <div className={styles.bgAbove}>
          <Presentation size={56} className="text-white" />
          <h2 data-testid="redirect-enseignement">Enseignement</h2>
          <p>
            Ressources éducatives sur la foi chrétienne, incluant articles, vidéos et études bibliques pour approfondir la compréhension des Écritures.
          </p>
        </div>
      </Link>
      <Link
        className={styles.gridItem}
        href="a-decouvrire"
        data-aos="flip-up"
      >
        <div className={styles.bgAbove}>
          <Brain size={56}  className="text-white" />
          <h2>À découvrir</h2>
          <p>
            Espace pour explorer de nouvelles ressources comme des livres, des films et des événements chrétiens inspirants.
          </p>
        </div>
      </Link>
      <Link
        className={styles.gridItem}
        href="chretien-qui-fait-exploits"
        data-aos="flip-up"
      >
        <div className={styles.bgAbove}>
          <Trophy size={56} className="text-white"  />
          <h2>Chrétien qui fait exploits</h2>
          <p>
            Témoignages de chrétiens ayant accompli des choses remarquables grâce à leur foi, incluant des histoires de missionnaires et d'activistes.
          </p>
        </div>
      </Link>
      <Link
        className={styles.gridItem}
        href="temoignage-de-sa-vie-avec-jesus"
        data-aos="flip-up"
      >
        <div className={styles.bgAbove}>
          <Users size={56} className="text-white"  />
          <h2>Témoignage</h2>
          <p>
            Partage et lecture de récits personnels sur les transformations spirituelles et les expériences vécues avec Dieu, pour encourager et inspirer.
          </p>
        </div>
      </Link>
      <Link className={styles.gridItem} href="podcast" data-aos="flip-down">
        <div className={styles.bgAbove}>
          <Headphones size={56} className="text-white" />
          <h2>Podcast</h2>
          <p>
            Série de podcasts sur des sujets liés à la vie chrétienne et à la spiritualité, offrant des enseignements et des discussions inspirantes à écouter à tout moment.
          </p>
        </div>
      </Link>
    </div>
  );
};

export default Discover;


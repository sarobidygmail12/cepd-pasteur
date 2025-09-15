// Header.js
"use client";
import React from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./header.module.css";
import { usePathname } from "next/navigation";
import { img } from "@/app/Utils/img";
import useUser from "@/app/Store/User";
import {House,Headphones,LogIn,UserRoundPlus,LogInIcon,BookCheck} from 'lucide-react'

const Header = () => {
  const path = usePathname();

  const { info } = useUser();

  return (
    <>
      {!path.includes("/admin") && (
        <header className={styles.header}>
          <div className={styles.container}>
            <div className={styles.logo}>
              <Link href="/">
                <Image
                  src="/logo.svg"
                  alt="Logo"
                  width={300}
                  height={100}
                />
              </Link>
            </div>
            <nav className={styles.nav}>
              <Link href="/" className={`${styles.link} ${styles.linkIcon}`}>
                <House />
                Acceuil
              </Link>
              <Link
                href="/enseignement"
                className={`${styles.link} ${styles.linkIcon}`}
              >
                <BookCheck />
                Enseignement
              </Link>
              <Link
                href="/podcast"
                className={`${styles.link} ${styles.linkIcon}`}
              >
                <Headphones />
                Podcast
              </Link>

              {!info._id && (
                <Link
                  href="/se-connecter"
                  className={`${styles.linkMobil} ${styles.link}`}
                >
                  <LogIn />
                  Se connecter
                </Link>
              )}

              {info.loading ? (
                <div className="skeleton line" />
              ) : (
                <>
                  {info._id ? (
                    <Link
                      href="/mon-compte"
                      className={`${styles.sign} ${styles.linkIcon}`}
                    >
                      {info.img ? (
                        <>
                          <Image
                            src={img(info.img)}
                            alt={info.lastName}
                            width={25}
                            height={25}
                          />
                        </>
                      ) : (
                        <>
                          {info.gender === "homme" ? (
                            <span className="material-symbols-outlined">
                              face
                            </span>
                          ) : (
                            <span className="material-symbols-outlined">
                              face_3
                            </span>
                          )}
                        </>
                      )}
                      Mon compte
                    </Link>
                  ) : (
                    <div className={styles.containerSign}>
                      <Link
                        href="/se-connecter"
                        className={`${styles.login} ${styles.linkIcon}`}
                      >
                        <LogInIcon />
                        Se connecter
                      </Link>
                      <Link
                        href="/s-inscrire"
                        className={`${styles.sign} ${styles.linkIcon}`}
                      >
                        <UserRoundPlus />
                        S&apos;inscrire
                      </Link>
                    </div>
                  )}
                </>
              )}
            </nav>
          </div>
        </header>
      )}
    </>
  );
};

export default Header;

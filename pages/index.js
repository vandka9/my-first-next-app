import Head from "next/head";
import styles from "../styles/Home.module.css";

import Player from "../components/Player";
import PlayerCSS from "../components/PlayerCSS";

export default function Home() {
  const videoJsOptions = {
    techOrder: ["youtube"],
    autoplay: true,
    controls: true,
    sources: [
      {
        src: "https://www.youtube.com/watch?v=IxQB14xVas0",
        type: "video/youtube",
      },
    ],
  };

  return (
    <div className={styles.container}>
      <Head>
        <title>Миний NextJs сайт</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className={styles.main}>
        <h1 className={styles.title}>
          Сайн байна уу: <a href="https://nextjs.org">Next.js!</a>
        </h1>

        <p className={styles.description}>
          Энэхүү сайтыг
          <code className={styles.code}> Сурах</code>
          зорилгоор бүтээв
        </p>

        <div className={styles.grid}>
          <a href="https://nextjs.org/docs" className={styles.card}>
            <h3>Миний тухай &rarr;</h3>
            <p>Би NextJs, React, Javascript технологид дуртай</p>
          </a>

          <a href="https://nextjs.org/learn" className={styles.card}>
            <h3>Хобби &rarr;</h3>
            <p>Ном унших?</p>
          </a>

          <Player {...videoJsOptions} />
          <PlayerCSS />
        </div>
      </main>

      <footer className={styles.footer}>
        <a
          href="https://vercel.com?utm_source=create-next-app&utm_medium=default-template&utm_campaign=create-next-app"
          target="_blank"
          rel="noopener noreferrer"
        >
          Powered by{" "}
          <img src="/vercel.svg" alt="Vercel Logo" className={styles.logo} />
        </a>
      </footer>
    </div>
  );
}

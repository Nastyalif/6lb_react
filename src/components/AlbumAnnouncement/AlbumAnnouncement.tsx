import styles from "./albumAnnouncement.module.css";

import coverMobile1x from "../../assets/covers/cover-mobile-1x.svg";
import coverMobile2x from "../../assets/covers/cover-mobile-2x.svg";
import coverDesktop1x from "../../assets/covers/cover-desktop-1x.svg";
import coverDesktop2x from "../../assets/covers/cover-desktop-2x.svg";

export type AlbumTrack = {
  title: string;
  duration: string;
};

export type AlbumAnnouncementProps = {
  albumTitle: string;
  artistName: string;
  tracks: AlbumTrack[];
};

export default function AlbumAnnouncement(props: AlbumAnnouncementProps) {
  // За умовою лабораторної показуємо лише перші 3 треки.
  const firstThree = props.tracks.slice(0, 3);

  return (
    <section className={styles.albumCard} aria-label="Анонс музичного альбому">
      <div className={styles.layout}>
        <div className={styles.coverWrap}>
          <picture>
            {/* На екранах від 768px підставляємо desktop-версію обкладинки. */}
            <source
              media="(min-width: 768px)"
              srcSet={`${coverDesktop1x} 1x, ${coverDesktop2x} 2x`}
            />
            {/* На мобільних використовуємо окремо підготовлене кадрування. */}
            <source
              media="(max-width: 767px)"
              srcSet={`${coverMobile1x} 1x, ${coverMobile2x} 2x`}
            />
            <img
              className={styles.coverImg}
              src={coverMobile1x}
              // 1x/2x дає чіткіше зображення на Retina/HiDPI екранах.
              srcSet={`${coverMobile1x} 1x, ${coverMobile2x} 2x`}
              alt={`Обкладинка альбому "${props.albumTitle}"`}
              width={800}
              height={800}
              loading="lazy"
              decoding="async"
            />
          </picture>
        </div>

        <div className={styles.meta}>
          <div className={styles.headRow}>
            <span className={styles.badge}>Новий реліз</span>
          </div>

          <h1 className={styles.title}>{props.albumTitle}</h1>
          <p className={styles.artist}>Виконавець: {props.artistName}</p>

          <div className={styles.tracksBlock}>
            <h2 className={styles.tracksTitle}>Треки (1-3)</h2>
            <ol className={styles.tracksList}>
              {firstThree.map((track, idx) => (
                // Key формується з назви + індексу в межах короткого списку.
                <li className={styles.trackItem} key={`${track.title}-${idx}`}>
                  <span className={styles.trackIndex}>{idx + 1}.</span>
                  <span className={styles.trackMain}>{track.title}</span>
                  <span className={styles.trackDuration}>
                    {track.duration}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <button
            className={styles.listenButton}
            type="button"
            onClick={() => {
              // Для лабораторної: показуємо реакцію UI без реального плеєра/API.
              window.alert("Плеєр буде додано пізніше. Натиснуто: Слухати.");
            }}
          >
            <span className={styles.playIcon} aria-hidden="true">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M10 8.5V15.5L16 12L10 8.5Z"
                  fill="currentColor"
                />
                <path
                  d="M12 21C16.9706 21 21 16.9706 21 12C21 7.02944 16.9706 3 12 3C7.02944 3 3 7.02944 3 12C3 16.9706 7.02944 21 12 21Z"
                  stroke="currentColor"
                  stroke-width="1.6"
                  opacity="0.7"
                />
              </svg>
            </span>
            Слухати
          </button>
        </div>
      </div>
    </section>
  );
}


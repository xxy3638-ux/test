import Image from "next/image";
import styles from "./site.module.css";

const stats = [
  ["16年", "工程实施经验"],
  ["320+", "累计交付项目"],
  ["98%", "节点履约率"],
  ["24h", "现场响应机制"],
];

export function Hero() {
  return (
    <section className={styles.hero} id="top">
      <Image className={styles.backgroundImage} src="/images/hero-construction.jpg" alt="" fill priority sizes="100vw" />
      <div className={styles.heroOverlay} />
      <div className={styles.container}>
        <div className={styles["hero-content"]}>
          <div className={styles.eyebrow}>全过程工程建设伙伴</div>
          <h1>让复杂工程准时、稳妥、可控地落地</h1>
          <p>恒筑工程为产业园区、商业综合体、市政配套与工业厂房提供设计深化、施工总承包、项目管理和交付运维服务。</p>
          <div className={styles["hero-actions"]}>
            <a className={styles.btn} href="#contact">预约项目评估</a>
            <a className={`${styles.btn} ${styles.secondary}`} href="#projects">查看工程案例</a>
          </div>
        </div>
      </div>
      <div className={styles["hero-stats"]}>
        {stats.map(([value, label]) => (
          <div className={styles.stat} key={label}><strong>{value}</strong><span>{label}</span></div>
        ))}
      </div>
    </section>
  );
}

import Image from "next/image";
import styles from "./site.module.css";

export function CallToAction() {
  return (
    <section className={styles.cta}>
      <Image className={styles.backgroundImage} src="/images/cta-engineering.jpg" alt="" fill sizes="100vw" />
      <div className={styles.ctaOverlay} />
      <div className={styles.container}><h2>正在规划新建、改造或扩建项目？先做一次工程可行性评估。</h2><a className={`${styles.btn} ${styles.secondary}`} href="#contact">提交项目资料</a></div>
    </section>
  );
}

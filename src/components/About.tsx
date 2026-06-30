import Image from "next/image";
import styles from "./site.module.css";

export function About() {
  return (
    <section id="about">
      <div className={`${styles.container} ${styles["about-wrap"]}`}>
        <div className={styles["about-media"]}>
          <div className={styles.large}><Image src="/images/about-blueprints.jpg" alt="工程师查看施工图纸" fill sizes="(max-width: 900px) 100vw, 34vw" /></div>
          <div className={styles.stack}>
            <div><Image src="/images/about-site.jpg" alt="工程设备与施工现场" fill sizes="(max-width: 620px) 50vw, 20vw" /></div>
            <div><Image src="/images/about-team.jpg" alt="工程团队沟通项目细节" fill sizes="(max-width: 620px) 50vw, 20vw" /></div>
          </div>
        </div>
        <div className={styles["about-copy"]}>
          <div className={styles.eyebrow}>公司实力</div>
          <h2>用工程师思维管理每一个现场细节</h2>
          <p>我们建立了项目经理负责制、节点复盘机制和数字化现场台账，让业主随时掌握进度、成本、变更和质量状态。</p>
          <p>团队由注册建造师、结构工程师、机电工程师、安全管理人员与造价顾问组成，能够快速响应复杂工程中的设计变更、交叉施工和供应链协调。</p>
          <ul className={styles.checks}>
            <li>ISO质量管理体系</li><li>安全文明施工标准</li><li>BIM协同深化</li><li>全过程成本控制</li>
          </ul>
          <a className={styles.btn} href="#contact">了解合作方式</a>
        </div>
      </div>
    </section>
  );
}

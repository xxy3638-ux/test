import { ContactForm } from "./ContactForm";
import styles from "./site.module.css";

const mapAddress = "Hanauer Landstraße 355, Frankfurt am Main, Deutschland";
const mapQuery = encodeURIComponent(mapAddress);

export function Contact() {
  return (
    <section className={styles.contact} id="contact">
      <div className={`${styles.container} ${styles["contact-wrap"]}`}>
        <div className={styles["contact-info"]}>
          <h2>联系恒筑工程</h2>
          <p>留下项目概况，我们将在一个工作日内安排工程顾问沟通。</p>
          <div className={styles["contact-row"]}><span>电话</span>400-816-9008</div>
          <div className={styles["contact-row"]}><span>邮箱</span>contact@hengzhu-engineering.com</div>
          <div className={styles["contact-row"]}><span>地址</span>Hanauer Landstraße 355<br />Frankfurt am Main, Deutschland</div>
        </div>
        <div className={styles["location-map"]} aria-label="恒筑工程公司位置地图">
          <iframe title={`恒筑工程公司位置：${mapAddress}`} src={`https://www.google.com/maps?q=${mapQuery}&z=16&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          <div className={styles["map-marker"]} aria-hidden="true"><span className={styles.mark}>H</span><span className={styles["map-marker-copy"]}>恒筑工程<small>HENGZHU ENGINEERING</small></span></div>
          <a className={styles["map-link"]} href={`https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`} target="_blank" rel="noopener noreferrer">打开路线导航 ↗</a>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

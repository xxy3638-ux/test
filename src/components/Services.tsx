import styles from "./site.module.css";

const services = [
  ["01", "工程总承包", "统筹设计、采购、施工与调试，形成清晰责任边界，缩短沟通链路，提高交付效率。"],
  ["02", "项目管理咨询", "提供进度计划、招采管理、成本控制、质量验收和风险预警，适配业主方管理需求。"],
  ["03", "机电与改造工程", "面向厂房、办公、商业与公共建筑，完成机电安装、节能改造、消防联动和运维升级。"],
];

export function Services() {
  return (
    <section className={styles.services} id="services">
      <div className={styles.container}>
        <div className={styles["section-head"]}>
          <h2>覆盖工程建设全周期的专业服务</h2>
          <p>从前期策划到竣工交付，我们用统一的计划、成本、质量和安全体系降低项目不确定性。</p>
        </div>
        <div className={styles["service-grid"]}>
          {services.map(([number, title, copy]) => (
            <article className={styles.service} key={number}>
              <div className={styles["service-icon"]}>{number}</div>
              <h3>{title}</h3><p>{copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import styles from "./site.module.css";

export function Header() {
  return (
    <>
      <div className={styles.topbar}>
        <div className={styles.container}>
          <span>总承包 · 工程设计 · 项目管理 · 运维改造</span>
          <span>服务热线：400-816-9008　邮箱：contact@hengzhu-engineering.com</span>
        </div>
      </div>
      <header className={styles.nav}>
        <div className={styles.container}>
          <a className={styles.logo} href="#top" aria-label="恒筑工程首页">
            <span className={styles.mark}>H</span>
            <span>恒筑工程<span>HENGZHU ENGINEERING</span></span>
          </a>
          <nav className={styles.navlinks} aria-label="主导航">
            <a href="#services">业务范围</a>
            <a href="#about">公司实力</a>
            <a href="#projects">项目案例</a>
            <a href="#process">服务流程</a>
            <a href="#contact" className={styles.btn}>获取方案</a>
          </nav>
        </div>
      </header>
    </>
  );
}

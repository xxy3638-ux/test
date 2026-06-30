import styles from "./site.module.css";

const steps = [
  ["01", "需求踏勘", "现场勘察、资料收集、目标确认，形成初步技术判断。"],
  ["02", "方案测算", "输出工程范围、进度节点、预算区间与主要风险清单。"],
  ["03", "组织实施", "建立项目组，推进设计深化、招采、施工和验收管理。"],
  ["04", "交付运维", "完成竣工资料、系统调试、培训移交和后续维保响应。"],
];

export function Process() {
  return (
    <section id="process">
      <div className={styles.container}>
        <div className={styles["section-head"]}><h2>清晰透明的合作流程</h2><p>每个阶段都有明确成果物和责任人，让项目推进有据可查。</p></div>
        <div className={styles["process-grid"]}>
          {steps.map(([number, title, copy]) => <div className={styles["process-item"]} key={number}><strong>{number}</strong><h3>{title}</h3><p>{copy}</p></div>)}
        </div>
      </div>
    </section>
  );
}

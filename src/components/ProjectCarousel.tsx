"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import styles from "./site.module.css";

const projects = [
  { image: "/images/darm28-perspective.jpg", alt: "DARM28 街角建筑效果图", type: "住宅与商业更新", title: "DARM28 街角综合体" },
  { image: "/images/high-rise-residential.png", alt: "现代高层住宅建筑效果图", type: "高层住宅", title: "云栖城市住宅塔楼" },
  { image: "/images/industrial-building.png", alt: "现代工业建筑效果图", type: "工业建筑", title: "智造生产与物流中心" },
  { image: "/images/civic-cultural-center.png", alt: "滨河文化中心建筑效果图", type: "公共文化建筑", title: "滨河文化艺术中心" },
  { image: "/images/urban-transit-hub.png", alt: "城市综合交通枢纽效果图", type: "市政交通设施", title: "城市综合交通枢纽" },
];

const gap = 18;

export function ProjectCarousel() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const [viewportWidth, setViewportWidth] = useState(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const itemsPerView = viewportWidth <= 620 ? 1 : viewportWidth <= 900 ? 2 : 3;
  const maximumIndex = Math.max(0, projects.length - itemsPerView);
  const safeCurrentIndex = Math.min(currentIndex, maximumIndex);
  const cardWidth = viewportWidth > 0 ? (viewportWidth - gap * (itemsPerView - 1)) / itemsPerView : 0;

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;
    const updateWidth = () => setViewportWidth(viewport.clientWidth);
    const observer = new ResizeObserver(updateWidth);
    updateWidth();
    observer.observe(viewport);
    return () => observer.disconnect();
  }, []);

  const move = useCallback((direction: number) => {
    setCurrentIndex((index) => (Math.min(index, maximumIndex) + direction + maximumIndex + 1) % (maximumIndex + 1));
  }, [maximumIndex]);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches || maximumIndex === 0) return;
    const timer = window.setInterval(() => move(1), 5000);
    return () => window.clearInterval(timer);
  }, [maximumIndex, move, paused]);

  const transform = useMemo(() => `translateX(-${safeCurrentIndex * (cardWidth + gap)}px)`, [cardWidth, safeCurrentIndex]);

  return (
    <section className={styles.projects} id="projects">
      <div className={styles.container}>
        <div className={styles["section-head"]}><h2>代表项目案例</h2><p>我们服务的项目类型覆盖产业空间、商业更新、市政配套和公共建筑，以结果和数据衡量交付质量。</p></div>
        <div
          className={styles["project-carousel"]}
          aria-label="代表项目轮播"
          role="region"
          tabIndex={0}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }}
          onKeyDown={(event) => {
            if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
            if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
          }}
        >
          <div className={styles["project-viewport"]} ref={viewportRef}>
            <div className={styles["project-track"]} style={{ transform }}>
              {projects.map((project, index) => (
                <article className={styles.project} key={project.title} style={{ flexBasis: cardWidth || undefined }} aria-hidden={index < safeCurrentIndex || index >= safeCurrentIndex + itemsPerView}>
                  <Image src={project.image} alt={project.alt} fill sizes="(max-width: 620px) 100vw, (max-width: 900px) 50vw, 33vw" />
                  <div className={styles["project-info"]}><span>{project.type}</span><h3>{project.title}</h3></div>
                </article>
              ))}
            </div>
          </div>
          <div className={styles["carousel-controls"]}>
            <button className={styles["carousel-btn"]} type="button" aria-label="上一个项目" onClick={() => move(-1)}>←</button>
            <div className={styles["carousel-dots"]} aria-label="项目分页">
              {Array.from({ length: maximumIndex + 1 }, (_, index) => (
                <button key={index} className={styles["carousel-dot"]} type="button" aria-label={`显示第 ${index + 1} 组项目`} aria-current={index === safeCurrentIndex} onClick={() => setCurrentIndex(index)} />
              ))}
            </div>
            <button className={styles["carousel-btn"]} type="button" aria-label="下一个项目" onClick={() => move(1)}>→</button>
          </div>
          <p className={styles.srOnly} aria-live="polite">当前显示第 {safeCurrentIndex + 1} 组项目，共 {maximumIndex + 1} 组</p>
        </div>
      </div>
    </section>
  );
}

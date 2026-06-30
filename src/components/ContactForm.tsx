"use client";

import { FormEvent, useRef, useState } from "react";
import { InquiryErrors, InquiryPayload, projectTypes, validateInquiry } from "@/lib/inquiry";
import styles from "./site.module.css";

type ApiResponse = {
  ok: boolean;
  message: string;
  fieldErrors?: InquiryErrors;
};

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries()) as InquiryPayload;
    const validation = validateInquiry(payload);
    if (!validation.data) {
      setErrors(validation.errors);
      setStatus("error");
      setMessage("请检查标出的表单内容。");
      return;
    }

    setErrors({});
    setStatus("submitting");
    setMessage("");

    try {
      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.data),
      });
      const result = (await response.json()) as ApiResponse;

      if (!response.ok) {
        setErrors(result.fieldErrors ?? {});
        setStatus("error");
        setMessage(result.message || "提交失败，请稍后重试。");
        return;
      }

      formRef.current?.reset();
      setStatus("success");
      setMessage(result.message);
    } catch {
      setStatus("error");
      setMessage("网络连接失败，请稍后重试。");
    }
  }

  const fieldProps = (field: keyof InquiryPayload) => ({
    "aria-invalid": Boolean(errors[field]),
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
    onChange: () => {
      if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
    },
  });

  return (
    <form className={styles["contact-form"]} ref={formRef} onSubmit={handleSubmit} noValidate>
      <div className={styles.field}>
        <label htmlFor="name">姓名</label>
        <input id="name" name="name" type="text" autoComplete="name" maxLength={40} placeholder="请输入姓名" {...fieldProps("name")} />
        {errors.name && <span className={styles["field-error"]} id="name-error">{errors.name}</span>}
      </div>
      <div className={styles.field}>
        <label htmlFor="phone">联系电话</label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={30} placeholder="请输入联系电话" {...fieldProps("phone")} />
        {errors.phone && <span className={styles["field-error"]} id="phone-error">{errors.phone}</span>}
      </div>
      <div className={styles.field}>
        <label htmlFor="projectType">项目类型</label>
        <select id="projectType" name="projectType" defaultValue="" {...fieldProps("projectType")}>
          <option value="" disabled>请选择项目类型</option>
          {projectTypes.map((type) => <option key={type} value={type}>{type}</option>)}
        </select>
        {errors.projectType && <span className={styles["field-error"]} id="projectType-error">{errors.projectType}</span>}
      </div>
      <div className={styles.field}>
        <label htmlFor="location">项目所在地（选填）</label>
        <input id="location" name="location" type="text" maxLength={80} placeholder="请输入项目所在地" {...fieldProps("location")} />
        {errors.location && <span className={styles["field-error"]} id="location-error">{errors.location}</span>}
      </div>
      <div className={`${styles.field} ${styles.fullWidth}`}>
        <label htmlFor="description">项目概况</label>
        <textarea id="description" name="description" maxLength={1000} placeholder="请简单描述项目规模、当前阶段和期望交付时间" {...fieldProps("description")} />
        {errors.description && <span className={styles["field-error"]} id="description-error">{errors.description}</span>}
      </div>
      <div className={styles["form-actions"]}>
        <button className={styles.btn} type="submit" disabled={status === "submitting"}>{status === "submitting" ? "正在提交…" : "发送需求"}</button>
        {message && <p className={`${styles["form-message"]} ${status === "success" ? styles.success : styles.error}`} role="status" aria-live="polite">{message}</p>}
      </div>
    </form>
  );
}

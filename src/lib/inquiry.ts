export const projectTypes = ["新建工程", "改造工程", "机电安装", "项目管理咨询"] as const;

export type InquiryField = "name" | "phone" | "projectType" | "location" | "description";

export type InquiryPayload = Record<InquiryField, string>;

export type InquiryErrors = Partial<Record<InquiryField, string>>;

const limits: Record<InquiryField, number> = {
  name: 40,
  phone: 30,
  projectType: 20,
  location: 80,
  description: 1000,
};

export function validateInquiry(input: unknown): { data?: InquiryPayload; errors: InquiryErrors } {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { errors: { name: "请求内容格式不正确。" } };
  }

  const source = input as Record<string, unknown>;
  const data = Object.fromEntries(
    (["name", "phone", "projectType", "location", "description"] as InquiryField[]).map((field) => [
      field,
      typeof source[field] === "string" ? source[field].trim() : "",
    ]),
  ) as InquiryPayload;
  const errors: InquiryErrors = {};

  if (!data.name) errors.name = "请输入姓名。";
  if (!data.phone) errors.phone = "请输入联系电话。";
  else if (!/^[+()\d\s-]{6,30}$/.test(data.phone)) errors.phone = "请输入有效的联系电话。";
  if (!data.projectType) errors.projectType = "请选择项目类型。";
  else if (!projectTypes.includes(data.projectType as (typeof projectTypes)[number])) errors.projectType = "请选择有效的项目类型。";
  if (!data.description) errors.description = "请简单描述项目情况。";

  (Object.keys(limits) as InquiryField[]).forEach((field) => {
    if (data[field].length > limits[field]) errors[field] = `内容不能超过 ${limits[field]} 个字符。`;
  });

  return Object.keys(errors).length ? { errors } : { data, errors };
}

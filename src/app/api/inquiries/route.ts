import { validateInquiry } from "@/lib/inquiry";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, message: "请求内容不是有效的 JSON。" }, { status: 400 });
  }

  const result = validateInquiry(body);
  if (!result.data) {
    return Response.json({ ok: false, message: "请检查表单内容。", fieldErrors: result.errors }, { status: 400 });
  }

  return Response.json(
    {
      ok: true,
      message: "演示提交已通过校验；当前版本不会保存或发送这些信息。",
      requestId: crypto.randomUUID(),
    },
    { status: 201 },
  );
}

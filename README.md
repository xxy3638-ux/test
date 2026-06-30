# 恒筑工程 Next.js 网站

由原始单页站点 `engineering-company.html` 迁移而来的 Next.js App Router 项目。

## 本地运行

```bash
pnpm install
pnpm dev
```

访问 <http://localhost:3000>。

## 质量检查

```bash
pnpm lint
pnpm typecheck
pnpm build
```

## 联系表单 API

`POST /api/inquiries` 接收 JSON 字段：`name`、`phone`、`projectType`、`location`、`description`。

该接口仅用于演示服务端校验，不保存数据、不发送邮件，也不记录个人信息。

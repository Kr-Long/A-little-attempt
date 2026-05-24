# 没有人真正被淘汰

React + Vite + Tailwind + Framer Motion 单页网站。

## 本地运行

```bash
npm install
npm run dev
```

## 打包

```bash
npm run build
```

## Vercel 部署

1. 把整个文件夹上传到 GitHub 新仓库。
2. 登录 Vercel。
3. New Project → Import Git Repository。
4. Framework 选择 Vite。
5. Build Command 使用 `npm run build`。
6. Output Directory 使用 `dist`。
7. Deploy。

部署成功后，Vercel 会自动生成一个公网网址。

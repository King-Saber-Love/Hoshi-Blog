# Hoshi Blog

Hoshi 的个人静态博客，用 [Astro](https://astro.build) 构建。站点名称是 **Hoshi Blog**，作者资料名为 **Hoshi**。界面语言由 `src/config.ts` 里的 `lang` 控制，当前为 `zh_CN`。

页面主体是一条居中、宽度大约 80rem 的内容壳，壁纸会从壳的两侧露出来。顶栏只和这条壳一样宽。导航在左侧，没有右侧栏；分类和标签是顶栏里的独立页面，不是菜单下面的侧栏小部件。

GitHub：[https://github.com/King-Saber-Love](https://github.com/King-Saber-Love)

## 本地运行

本仓库使用 npm（已包含 `package-lock.json`）。在项目根目录执行：

```bash
npm install
npm run dev
```

开发服务器地址是 <http://localhost:4321>。

构建与预览：

```bash
npm run build
npm run preview
```

`npm run build` 会把站点输出到 `./dist/`，并接着运行 Pagefind 生成生产环境的搜索索引。`npm run preview` 需要先完成构建。

开发模式下，搜索使用本地的 `search-index.json`。生产构建完成后优先走 Pagefind；如果 Pagefind 没有加载成功，会回退到同一份本地索引。

## 写文章

新文章可以手动放在 `src/content/posts/`，也可以用脚本生成：

```bash
npm run new-post -- <filename>
```

文件名可以带或不带 `.md` 后缀，也可以写成 `folder/index.md` 这样的子目录。封面图等资源可以和文章放在同一个文件夹里。

```
src/content/posts/
├── hello.md
└── trip-notes/
    ├── cover.jpg
    └── index.md
```

随后直接编辑生成的 Markdown。Frontmatter 常用字段如下：

```yaml
---
title: 我的第一篇文章
published: 2026-11-29
description: 会出现在文章列表里的简短介绍。
image: ./cover.jpg
tags: [日常, 笔记]
category: Life
draft: false
lang: ''
---
```

| 字段 | 说明 |
|------|------|
| `title` | 文章标题 |
| `published` | 发布日期 |
| `updated` | 可选，更新日期 |
| `description` | 可选，列表页上的简介 |
| `image` | 可选，封面。以 `http://` 或 `https://` 开头为网络图片，以 `/` 开头表示 `public` 目录，其余为相对当前 Markdown 文件的路径 |
| `tags` | 标签列表 |
| `category` | 分类。支持用斜杠表示层级，例如 `Tech/Frontend` |
| `draft` | 为 `true` 时，生产构建不会把它放进对外列表；本地 `npm run dev` 时仍可预览，卡片上会标成草稿 |
| `lang` | 可选。仅当这篇文章的语言和 `src/config.ts` 里的站点语言不同时需要填写 |

「关于」页在 `src/content/spec/about.md`。

## 主要配置

- `src/config.ts`：站点标题、语言、主题色、壁纸、导航链接、个人资料、代码高亮主题等
- `astro.config.mjs`：Astro 构建配置。站点 URL（`site`）目前仍是注释状态，部署前需要按实际域名取消注释并填写
- `src/content/config.ts`：文章 Frontmatter 的字段定义

部署可以参考 [Astro 部署指南](https://docs.astro.build/zh-cn/guides/deploy/)。设置正式地址前，先编辑 `astro.config.mjs` 中的 `site` 字段。

## 常用命令

下列命令都在项目根目录执行：

| 命令 | 作用 |
|------|------|
| `npm install` | 安装依赖 |
| `npm run dev` | 在 `http://localhost:4321` 启动开发服务器 |
| `npm run build` | 构建站点到 `./dist/`，并生成 Pagefind 搜索索引 |
| `npm run preview` | 预览已构建的站点（需先执行 `npm run build`） |
| `npm run new-post -- <filename>` | 创建一篇新文章 |
| `npm run astro -- --help` | 查看 Astro CLI 帮助 |

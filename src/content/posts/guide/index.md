---
title: 在 Hoshi Blog 写文章
published: 2026-11-29
description: 新文章放在哪里、Frontmatter 怎么写，以及草稿如何保持未发布。
image: "./cover.jpeg"
tags: [写作, 笔记]
category: 指南
draft: false
---

这篇短文用来提醒，在 Hoshi Blog 里文章是怎么组织的。站点用 [Astro](https://astro.build/) 构建。这里没有写到的框架细节，可以查看 [Astro 文档](https://docs.astro.build/zh-cn/)。

## Frontmatter

```yaml
---
title: 我的第一篇文章
published: 2026-11-29
description: 会出现在文章列表里的简短介绍。
image: ./cover.jpg
tags: [笔记, 日常]
category: 生活
draft: false
---
```

| 字段 | 说明 |
|------|------|
| `title` | 文章标题。 |
| `published` | 发布日期。 |
| `updated` | 可选，最后更新日期。 |
| `description` | 可选，出现在首页和其他列表页上的简介。 |
| `image` | 可选，封面。以 `http://` 或 `https://` 开头为网络图片，以 `/` 开头表示 `public` 目录，其余为相对当前 Markdown 文件的路径。 |
| `tags` | 文章标签。 |
| `category` | 文章分类。支持用斜杠表示层级，例如 `技术/前端`。 |
| `draft` | 为 `true` 时，正式构建不会把它放进对外列表；本地执行 `npm run dev` 时仍可预览。 |
| `lang` | 可选。仅当这篇文章的语言和 `src/config.ts` 里的 `lang` 不同时需要填写。 |

## 文件放在哪里

文章文件放在 `src/content/posts/` 目录下。简单的一篇用单独的 Markdown 文件即可。如果有封面或其他资源，可以和 `index.md` 放在同一个文件夹里：

```
src/content/posts/
├── hello.md
└── trip-notes/
    ├── cover.jpg
    └── index.md
```

也可以用脚本创建文件：

```bash
npm run new-post -- hello
```

如果是带文件夹的文章：

```bash
npm run new-post -- trip-notes/index
```

关于页是特殊文档，路径是 `src/content/spec/about.md`，不是普通文章。

---
title: 草稿不会出现在正式站点
published: 2026-11-29
description: 未发布的草稿在这篇博客里是怎么工作的。
image: "./draft-cover.jpeg"
tags: [写作, 笔记]
category: 指南
draft: true
---

这是一篇草稿。Frontmatter 里把 `draft` 设成了 `true`，因此正式构建时，它不会出现在对外的文章列表、归档，以及标签或分类页面中。

本地执行 `npm run dev` 时，你仍然可以打开它，检查排版和样式。文章卡片上会标成草稿，方便和已发布的内容区分开。

写完以后，把这个字段改成 `false` 并保存即可：

```markdown
---
title: 草稿不会出现在正式站点
published: 2026-11-29
tags: [写作, 笔记]
category: 指南
draft: false
---
```

标题、日期和其他字段可以保持不变。是否对外发布，只由这个草稿标记决定。

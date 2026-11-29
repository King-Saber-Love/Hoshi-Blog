---
title: 本站额外的 Markdown 写法
published: 2026-11-29
updated: 2026-11-29
description: 在 Hoshi Blog 文章里可以使用的 GitHub 仓库卡片、提示框和折叠文本。
image: "./markdown-extended-cover.jpeg"
tags: [Markdown, 写作]
category: 指南
draft: false
---

除了普通 Markdown，文章还可以使用本站已经支持的一些扩展写法。

## GitHub 仓库卡片

仓库卡片会在页面打开时，从 GitHub API 读取标题、简介和其他元数据。

::github{repo="withastro/astro"}

写法如下，填入 `owner/repo` 即可：

```markdown
::github{repo="withastro/astro"}
```

如果要展示自己的项目，把同一条指令改成你的仓库即可，例如 `King-Saber-Love/<repo>`。

## 提示框

可以使用这些类型：`note`、`tip`、`important`、`warning` 和 `caution`。

:::note
提示框适合放读者扫读时也不该错过的信息。
:::

:::tip
建议是可选的，但往往能让某一步更轻松。
:::

:::important
重要说明是完成这项操作时必须知道的内容。
:::

:::warning
警告用来标出继续之前需要留意的风险。
:::

:::caution
注意则描述某一步处理不当时，很可能出现的不好结果。
:::

### 基本写法

```markdown
:::note
提示框适合放读者扫读时也不该错过的信息。
:::

:::tip
建议是可选的，但往往能让某一步更轻松。
:::
```

### 自定义标题

提示框的标题可以换成自己的文字：

:::note[自定义标题]
这条说明使用了自定义标题，而不是默认标签。
:::

```markdown
:::note[自定义标题]
这条说明使用了自定义标题，而不是默认标签。
:::
```

### GitHub 风格的提示

> [!TIP]
> [GitHub 的提示语法](https://github.com/orgs/community/discussions/16925) 在这里同样可用。

```markdown
> [!NOTE]
> 也支持 GitHub 风格的提示语法。

> [!TIP]
> 也支持 GitHub 风格的提示语法。
```

## 折叠文本

折叠文本会先把一小段内容藏起来，点开后才显示。里面的 Markdown 仍然有效。

结局 :spoiler[暂时**还不能看**]。

```markdown
结局 :spoiler[暂时**还不能看**]。
```

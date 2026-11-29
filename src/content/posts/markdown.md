---
title: 文章里的常用 Markdown
published: 2026-11-29
description: 在本站写文章时可以用到的日常 Markdown 语法速览。
image: "./markdown-cover.jpeg"
tags: [Markdown, 写作]
category: 指南
draft: false
---

这是一篇写作示例，不是完整的语法规范。可以用来查看普通 Markdown 在 Hoshi Blog 文章里会怎样呈现。

## 标题和段落

空一行就会开始一个新段落。同一句话里可以同时使用 _斜体_、**粗体** 和 `行内代码`。

### 三级标题

链接可以指向 [外部网站](https://astro.build/)，也可以跳到 [本文的另一个标题](#列表)。

## 列表

- 一条普通项目
- 另一条项目
  - 一条嵌套项目
- 最后一条

有序列表的写法相同：

1. 打开 Markdown 文件。
2. 写好 Frontmatter 和正文。
3. 保存，然后刷新本地预览。

## 引用、分隔线和强调

> 引用块可以写成不止一段。
>
> 两段之间的空行也要保留 `>`。

三条短横线会变成一条分隔线：

---

如果处理器支持转换，可以用 `--` 和 `...` 写出短破折号和省略号。也可以直接输入这些字符：–、…、☺。

## 代码

用四个空格缩进，就可以写出代码块：

    const title = "Hoshi Blog";
    console.log(title);

也可以用围栏，并标明语言：

```python
from datetime import date

def greeting(name: str) -> str:
    return f"Hello, {name}. Today is {date.today()}."

print(greeting("Hoshi"))
```

## 表格

| 尺码 | 材质 | 颜色 |
|------|------|------|
| 9 | 皮革 | 棕色 |
| 10 | 帆布 | 本色 |
| 11 | 玻璃 | 透明 |

## 脚注和定义列表

这里有一个脚注引用。[^note]

[^note]: 脚注写在源文件末尾，阅读时会出现在引用附近。

苹果
: 短途步行时很好带。

橙子
: 会稍微麻烦一点，但还是值得。

## 数学公式

行内公式用单个美元符号包裹，例如 $\omega = d\phi / dt$。独立公式需要单独占一行：

$$I = \int \rho R^{2} dV$$

如果要按字面显示某个 Markdown 字符，可以在前面加反斜杠：\`code\`、\*星号\*。

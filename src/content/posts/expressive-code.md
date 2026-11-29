---
title: 用 Expressive Code 展示代码块
published: 2026-11-29
description: 在 Hoshi Blog 文章里，开启 Expressive Code 后围栏代码会是什么样子。
image: "./expressive-code-cover.jpeg"
tags: [Markdown, 代码]
category: 技术/前端
draft: false
---

本站的文章会用 [Expressive Code](https://expressive-code.com/) 来渲染围栏代码。下面这些例子覆盖了写技术笔记时最常用的功能。更完整的说明可以看官方文档。

## 语法高亮

[语法高亮](https://expressive-code.com/key-features/syntax-highlighting/) 会跟随代码围栏上的语言标记。

### 普通高亮

```js
const site = "Hoshi Blog";
console.log(`Writing a note for ${site}`);
```

### ANSI 转义序列

```ansi
ANSI colors:
- Regular: [31mRed[0m [32mGreen[0m [33mYellow[0m [34mBlue[0m [35mMagenta[0m [36mCyan[0m
- Bold:    [1;31mRed[0m [1;32mGreen[0m [1;33mYellow[0m [1;34mBlue[0m [1;35mMagenta[0m [1;36mCyan[0m
- Dimmed:  [2;31mRed[0m [2;32mGreen[0m [2;33mYellow[0m [2;34mBlue[0m [2;35mMagenta[0m [2;36mCyan[0m

256 colors (160-177):
[38;5;160m160 [38;5;161m161 [38;5;162m162 [38;5;163m163 [38;5;164m164 [38;5;165m165[0m
[38;5;166m166 [38;5;167m167 [38;5;168m168 [38;5;169m169 [38;5;170m170 [38;5;171m171[0m
[38;5;172m172 [38;5;173m173 [38;5;174m174 [38;5;175m175 [38;5;176m176 [38;5;177m177[0m

Full RGB:
[38;2;34;139;34mForestGreen - RGB(34, 139, 34)[0m

Text formatting: [1mBold[0m [2mDimmed[0m [3mItalic[0m [4mUnderline[0m
```

## 编辑器和终端外框

完整选项见 [frames](https://expressive-code.com/key-features/frames/)。

### 编辑器外框

加上 `title` 属性后，代码块会带上文件标签：

```js title="greet.js"
export function greet(name) {
  return `Hello, ${name}.`;
}
```

---

注释里的路径也可以当作文件名：

```html
<!-- src/components/Card.html -->
<article class="card">A compact note card</article>
```

### 终端外框

```bash
echo "A terminal block without a title"
```

---

```powershell title="profile.ps1"
Write-Output "This session has a title."
```

### 覆盖外框类型

```sh frame="none"
echo "This command has no frame."
```

---

```ps frame="code" title="Watch-Log.ps1"
# Without the override, this would look like a terminal
function Watch-Log { Get-Content -Tail 20 -Wait $args }
New-Alias tail Watch-Log
```

## 文本和行标记

[文本和行标记](https://expressive-code.com/key-features/text-markers/) 可以高亮、插入或删除整行，也可以标出短语。

### 标记整行和行范围

```js {1, 4, 7-8}
const title = "Hoshi Blog";
const year = 2026;
const tags = ["notes", "code"];
const published = true;
const draft = false;

function summary() {
  return `${title} (${year})`;
}
```

### 标记类型：mark、ins 和 del

```js title="publish.js" del={2} ins={3-4} {6}
function publish(post) {
  post.status = "draft";
  post.status = "published";
  post.updated = new Date();

  return post.slug;
}
```

### 给行标记加标签

```jsx {"1":5} del={"2":7-8} ins={"3":10-12}
// PostActions.jsx
<button
  type="button"
  {...props}
  value={value}
  className={buttonClassName}
  disabled={disabled}
  hidden={hidden}
>
  {children &&
    !hidden &&
    (typeof children === "string" ? <span>{children}</span> : children)}
</button>
```

### 较长的标签单独占一行

```jsx {"1. Keep the value here:":5-6} del={"2. Drop disabled and hidden:":8-10} ins={"3. Render the children:":12-15}
// PostActions.jsx
<button
  type="button"
  {...props}

  value={value}
  className={buttonClassName}

  disabled={disabled}
  hidden={hidden}
>

  {children &&
    !hidden &&
    (typeof children === "string" ? <span>{children}</span> : children)}
</button>
```

### 类似 diff 的写法

```diff
+a line added in this revision
-a line removed in this revision
a line that did not change
```

---

```diff
--- a/notes.md
+++ b/notes.md
@@ -1,3 +1,4 @@
+added in the working copy
-removed from the previous copy
 spacing and the rest of the line stay intact
```

### 在高亮代码里使用 diff 标记

```diff lang="js"
  function latestTitle() {
    // The block is still highlighted as JavaScript
-   return "Untitled note";
+   return "Hoshi Blog";
  }
```

### 标记行内的短语

```js "title"
function describe(post) {
  // Every match of the marked phrase is highlighted
  return `The title is ${post.title}`;
}
```

### 正则表达式

```ts /draft|published/
console.log("Both draft and published will be marked.");
```

### 转义正斜杠

```sh /\/ho.*\//
echo "hello" > /home/hoshi/notes.txt
```

### 行内标记类型

```js "return slug;" ins="published" del="draft"
function statusLabel(post) {
  console.log("Switch the post from draft to published");
  // The return value uses the default marker
  return slug;
}
```

## 自动换行

[自动换行](https://expressive-code.com/key-features/word-wrap/) 可以只对某一个代码块生效。

### 打开或关闭换行

```js wrap
function blurb() {
  return "A long sentence that will wrap once the code column is narrower than this line, which is useful for notes with wide examples."
}
```

---

```js wrap=false
function blurb() {
  return "A long sentence that will wrap once the code column is narrower than this line, which is useful for notes with wide examples."
}
```

### 换行后的缩进

```js wrap preserveIndent
function blurb() {
  return "A long sentence that will wrap once the code column is narrower than this line, which is useful for notes with wide examples."
}
```

---

```js wrap preserveIndent=false
function blurb() {
  return "A long sentence that will wrap once the code column is narrower than this line, which is useful for notes with wide examples."
}
```

## 可折叠区域

[可折叠区域](https://expressive-code.com/plugins/collapsible-sections/) 可以把多数读者可以跳过的准备或收尾代码先收起来。

```js collapse={1-5, 12-14, 21-24}
// This setup is collapsed by default
import { createNotes } from "./notes"
import { defaultFilters } from "./filters"

const notes = createNotes(defaultFilters())

// This part stays visible
notes.add("Afternoon walk", { tags: ["daily"] })

function wordCount(text) {
  // A second collapsed section
  const parts = text.trim().split(/\s+/)
  const count = parts.filter(Boolean).length
  const label = "words"

  // This stays visible
  console.log(`${count} ${label}`)
  return count
}

// Teardown is collapsed again
notes.flush()
notes.close()
notes.shutdown({ reason: "end of sample" })
```

## 行号

[行号](https://expressive-code.com/plugins/line-numbers/) 可以按代码块单独打开或关闭。

### 显示或隐藏行号

```js showLineNumbers
const title = "Hoshi Blog";
console.log(title);
console.log("This is line 3");
```

---

```js showLineNumbers=false
console.log("No gutter on this block");
console.log("The line number is hidden");
```

### 从指定行号开始

```js showLineNumbers startLineNumber=5
console.log("This line is numbered 5");
console.log("This line is numbered 6");
```

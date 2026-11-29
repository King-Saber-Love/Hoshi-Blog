---
title: 在文章中嵌入视频
published: 2026-11-29
description: 把平台提供的嵌入代码贴进 Markdown，就能在文章里播放视频。
image: "./video-cover.jpeg"
tags: [视频, 写作]
category: 媒体
draft: false
---

要在文章里放一段视频，可以从 YouTube、Bilibili，或其他提供 `<iframe>` 的平台复制嵌入代码，直接贴进 Markdown 文件。一篇典型的文章可以写成这样：

```markdown
---
title: 在文章中嵌入视频
published: 2026-11-29
---

<iframe width="100%" height="468" src="https://www.youtube.com/embed/5gIf0_xpFPI?si=N1WTorLKL0uwLsU_" title="YouTube video player" frameborder="0" allowfullscreen></iframe>
```

把 iframe 的宽度设成 `100%`，播放器就会跟着正文栏的宽度走。

## YouTube

<iframe width="100%" height="468" src="https://www.youtube.com/embed/LHj15RJBaQk" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>

## Bilibili

<iframe width="100%" height="468" src="//player.bilibili.com/player.html?bvid=BV1pzA6eJE1s&p=1" scrolling="no" border="0" frameborder="no" framespacing="0" allowfullscreen="true"> </iframe>

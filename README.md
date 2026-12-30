# Rick 的 Shopify 笔记

网站地址：https://rick-shopify.github.io

## 联系方式

在 `_config.yml` 中填写 `contact_email` 或 `contact_wechat`，留空的一项不会显示。

## 发布新文章

在 `_posts` 目录新建文件，文件名格式为 `年-月-日-英文标题.md`，例如 `2027-01-05-liquid-tips.md`：

```markdown
---
title: 文章标题
categories: [建站指南]
description: 显示在卡片和标题下方的一句话简介
minutes: 5
cover: a
cover_text: Guide
---

## 小标题

正文。
```

- `cover` 可选 `a` 到 `f`，对应六种封面配色；`cover_text` 是封面上的短词。
- 提交到 `main` 分支后，一两分钟网站会自动更新。

## 注意：Liquid 代码

文章里写 Shopify Liquid 代码时，需要用 raw 标签包起来，否则可能导致构建失败：

    {% raw %}
    {{ product.title }}
    {% endraw %}

## 修改站点内容

- 网站名称、简介、联系方式：`_config.yml`
- 首页文案和服务：`index.html`
- 关于页面：`about.md`
- 联系页面：`contact.html`
- 样式：`assets/style.css`

# Rick 的 Shopify 笔记

博客地址：https://rick-shopify.github.io

## 发布新文章

1. 在 `_posts` 目录新建文件，文件名格式为 `年-月-日-英文标题.md`，例如 `2027-01-05-liquid-tips.md`。
2. 文件开头写上标题和分类：

   ```markdown
   ---
   title: 文章标题
   categories: [开发]
   ---

   这里是首页显示的摘要。

   <!-- more -->

   这里是正文。
   ```

3. 提交到 `main` 分支，一两分钟后网站会自动更新。

## 注意：Liquid 代码

博客使用 Jekyll 生成，会把 `{{ }}` 和 `{% %}` 当成模板执行。文章里写 Shopify Liquid 代码时，需要用 raw 标签包起来，否则可能导致构建失败：

    {% raw %}
    {{ product.title }}
    {% endraw %}

## 修改站点信息

- 博客名称和简介：`_config.yml`
- 关于页面：`about.md`
- 样式：`assets/style.css`
- 页面结构：`_layouts/`
- 图片：可以放在 `assets/images/`，正文里写 `![说明](/assets/images/example.png)`

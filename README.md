# CDS820 IDC 导购站

这是一个基于 **GitHub Pages + Jekyll** 的独立 IDC 服务商推荐与联盟导购网站。

## 目录导航

| 目录 / 文件 | 用途 | 维护说明 |
|---|---|---|
| `_config.yml` | Jekyll 站点、集合、默认布局和排除规则 | 站点级配置 |
| `_data/` | 可复用的站点数据 | 首页精选商家、Blog 分类等 |
| `_includes/` | 全站公共 HTML 片段 | Header、Footer、Head |
| `_layouts/` | 页面模板 | base、provider、product、post、blog-category |
| `_providers/` | IDC 服务商内容集合 | 每个品牌一个 Markdown 文件 |
| `_products/` | 产品内容集合（预留） | 按产品建立 Markdown 文件 |
| `_posts/` | Blog 文章集合 | 新文章按 Jekyll 日期命名 |
| `assets/css/` | 新站公共样式 | site.css、blog.css、广告组件样式 |
| `assets/js/` | 新站公共脚本 | site.js、blog-index.js、广告组件脚本 |
| `assets/ads/` | 广告占位图 | 合作启用后维护 |
| `ads/` | 广告配置与说明 | ads.json、README |
| `providers/` | 服务商目录入口 | 自动读取服务商集合 |
| `products/` | 产品分类入口 | 产品导航页 |
| `blog/` | Blog 首页及 10 个专题入口 | 分类专题页 |
| `about/`、`advertise/` | 关于本站、商家合作页面 | 面向读者与 IDC 商家 |
| `jp/`、`us/` | 日文/美国地区旧内容入口 | 保留原有 URL |
| `static/shluqu/` | 旧站模板静态资源包 | 旧文章依赖，暂不移动或清理 |
| `docs/` | 内部维护文档与内容规范 | 已从 Jekyll 发布中排除 |

## 公共代码规范

- 全站共享结构放在 `_includes/`，不要在每个页面重复维护 Header、Footer、SEO head。
- 页面骨架放在 `_layouts/`，具体内容放在页面、`_providers/`、`_products/` 或 `_posts/`。
- 可重复维护的数据放在 `_data/`，不要把首页精选商家名单硬编码在 HTML 中。
- 新站共享 CSS / JavaScript 放在 `assets/css/`、`assets/js/`。
- 广告位配置与广告素材分别放在 `ads/` 和 `assets/ads/`。
- 新增服务商品牌：复制 `docs/templates/PROVIDER_TEMPLATE.md`，创建到 `_providers/<brand-id>.md`。
- 新增产品：复制 `docs/templates/PRODUCT_TEMPLATE.md`，创建到 `_products/<product-id>.md`。
- 新增文章：放入 `_posts/YYYY-MM-DD-title.md`，并遵循 Blog 内容规划。

## URL 与旧内容保护

根目录保留了大量已发布的历史 SEO HTML 页面。它们的文件名就是现有公开 URL，可能已被搜索引擎收录或被外部网站引用，因此**不因目录整洁而批量搬动、改名或删除**。后续若要迁移，必须先制定 301 重定向和站内链接更新方案。

`static/shluqu/` 是旧站主题静态资源目录，体积较大且包含历史页面可能仍在引用的图片、字体、CSS 和 JS。当前只做归档说明，不贸然删除或改路径。

## 内部文档

- [站点结构与维护规范](architecture.md)
- [Blog 内容规划](seo/blog-content-plan.md)
- [服务商模板](templates/PROVIDER_TEMPLATE.md)
- [产品模板](templates/PRODUCT_TEMPLATE.md)

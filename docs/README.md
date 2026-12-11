# 站点结构与全站文件分类

## 当前仓库概况

本次盘点 Git 树：**880 个文件**。其中 `static/` 下有 743 个旧主题静态资源文件，约 92.7 MB；根目录有 61 个文件；其余主要是 Jekyll 结构目录、服务商数据和专题页面。

## 分类原则

### 1. Jekyll 核心目录（保留现有标准结构）
- `_includes/`：全站公共片段（页头、页脚、SEO head）。
- `_layouts/`：页面模板（基础、品牌、产品、文章、Blog 分类）。
- `_data/`：站点数据（首页精选商家、Blog 分类）。
- `_providers/`：服务商内容集合，当前 33 个品牌文件。
- `_products/`：产品集合目录，作为后续产品档案扩展位置。
- `_posts/`：Blog 文章集合，按 Jekyll 规范新增文章。
- `_config.yml`：集合、永久链接、默认布局和构建排除配置。

### 2. 公共前端资源
- `assets/css/site.css`：新站全局样式。
- `assets/css/blog.css`：Blog 专用样式。
- `assets/css/ad-manager.css`：广告组件样式。
- `assets/js/site.js`：全站交互。
- `assets/js/blog-index.js`：Blog 列表交互。
- `assets/js/ad-manager.js`：广告组件逻辑。
- `assets/ads/`：广告占位 SVG。

新增公共 CSS / JS 应放在 assets 对应目录，通过 include 或页面布局引用；不要再向根目录随意新增公共脚本和样式。

### 3. 业务页面目录
- `providers/`：服务商目录入口。
- `products/`：产品分类入口。
- `blog/`：Blog 首页和 VPS、云服务器、独立服务器、服务商评测、机房地区、线路网络、性能测试、优惠价格、建站运维、存储 CDN 等 10 个主题入口。
- `about/`：网站说明。
- `advertise/`：商家收录、推广与联盟合作。
- `ads/`：广告配置及说明。

### 4. 地区内容
- `jp/`：日本地区内容，保留原 URL。
- `us/`：美国地区内容，保留原 URL。

### 5. 旧站兼容内容
- 根目录大量 `.html`：历史 SEO 落地页、品牌文章、服务器地区专题。文件名对应公开 URL，暂不搬动。
- `static/shluqu/`：旧主题资源包（CSS、字体、图片、JS 等），可能仍被旧页面引用。先保留原路径。
- 根目录 `style.css`、`script.js`：历史页面资源，未完成引用关系审计前不移动、不删除。
- 根目录 `favicon.png`、`image.png`、验证 HTML、`ads.txt`、`robots.txt`、`rss.xml`、`sitemap.xml`：站点入口、搜索引擎验证或协议文件，保留在根目录。

## 文档归档调整

- Blog 内容计划归档至 `docs/seo/blog-content-plan.md`。
- 服务商和产品模板归档至 `docs/templates/`。
- 内部文档目录 `docs/` 已加入 Jekyll exclude，不作为公开网页发布。
- 根目录 README 改为项目导航和维护说明。

## 暂不删除的原因

目前不能仅凭文件名判断旧 HTML、图片、字体或脚本是无用文件。删除前需要全仓引用扫描、页面访问数据和 URL 重定向方案。本次不做可能破坏 SEO 或旧页面的清理。

## 新文件放置规则

| 新增内容 | 放置位置 |
|---|---|
| 服务商档案 | `_providers/` |
| 产品档案 | `_products/` |
| Blog 文章 | `_posts/` |
| Blog 分类数据 | `_data/blog_categories.yml` |
| 首页精选商家 | `_data/home_featured_providers.yml` |
| 公共 HTML | `_includes/` |
| 页面模板 | `_layouts/` |
| 公共 CSS | `assets/css/` |
| 公共 JavaScript | `assets/js/` |
| 图片、图标、字体 | `assets/images/`、`assets/icons/`、`assets/fonts/`（新资源按类型放置） |
| 广告配置 | `ads/` |
| 内部说明文档 | `docs/` |

# 广告位集中管理

广告位统一在 `ads/ads.json` 配置，旧版页面通过公共主题脚本加载，新版页面通过公共布局加载。

- 顶部横幅：5 个，1200 × 100 px，导航下方展示。
- 内页右侧：50 个，250 × 100 px，首页不显示；其他内容页显示在可滚动侧栏。
- 占位图位于 `assets/ads/`，目前使用不同色调的 SVG 占位素材。

修改广告时编辑 JSON 对应条目的 `image`、`href`、`alt`、`enabled`。空 `href` 只展示占位图。正式广告链接自动添加 `rel="sponsored nofollow noopener"`。

新增服务商：在 `_providers/` 新建 Markdown 文件，按根目录 `PROVIDER_TEMPLATE.md` 填写。Jekyll 自动生成品牌资料页并更新目录。

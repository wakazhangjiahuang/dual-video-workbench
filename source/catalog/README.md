# 冻结目录原始材料

- `motion.json` 保存 Motion Studio 模板 ID、系列、默认参数及控件快照，`motion-check.json` 是提取时的汇总记录。
- `shot.json` 保存 Shotcraft 卡片与样式索引，`shot-zh.js` 保存中文词条。
- `shotcraft-recipes/` 保存随 V3 使用的 124 份原始 Markdown 配方。已验证的逐词入场适配稿见 `blur.md`。
- 运行时资源定义在 `public/data/`，视频对应关系在 `local-assets.json`，可浏览预览在 `public/previews/`。以运行时的已校验资源和 ID 为发布准据。
- Motion Studio 的原始上游构建由根目录 `build-editor.cjs` 获取固定提交。原生改动以 `native-overlay/` 与构建脚本为准。

## 维护样例：逐词模糊入场

实际资产 ID 为 `s:blur-slide`，主样式 `blur-slide`。公开分享地址的片段为 `#card/s%3Ablur-slide~blur-slide`。

- 在 `public/data/*-catalog.js` 中以 `name: blur-slide` 找到条目，关联样式与用途。结构遵循同批次条目，对已有条目保留 `name` 和样式 `key`。
- 在 `public/data/*-recipes.js` 同一 ID 下维护公开配方正文。此条的原始材料是 [blur-slide.md](shotcraft-recipes/blur-slide.md)，适配稿为 [blur.md](blur.md)。
- 预览复用 `shot:blur-slide.mp4` 与 `shot:blur-slide.jpg`。新增独立样片时，在 `public/data/000-core.js` 的 `previewMedia` 添加对应路径，媒体放在 `public/previews/shot/`。如果目录尚未展开，先构建，再从 `_site/previews/` 恢复。
- 素材变更后运行 `sh checks/repack-media.sh`。新增样片或卡片时同步改变 `checks/verify.cjs` 的发行库存断言并运行构建检查。仅在明确提供专用可运行实现时增加可编辑状态。

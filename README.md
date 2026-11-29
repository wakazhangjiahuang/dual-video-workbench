# 双库剪辑工作台

[打开 GitHub Pages 工作台](https://wakazhangjiahuang.github.io/dual-video-workbench/) · [逐词模糊入场](https://wakazhangjiahuang.github.io/dual-video-workbench/#card/s%3Ablur-slide~blur-slide) · [Skill 交接说明](bridge/README.md)

在资源库按剪辑职责、来源和关键词组合筛选。打开「逐词模糊入场」播放 Shotcraft 成品样片，点击「用此资源制作」，替换文字、素材、颜色或时序。项目里可拖动进度、复制当前配方、导出预览视频及包含素材的交接包。上传参考视频后，可定选段、记录人工观察、入库并导出含原片的交接包。

| 内容 | 浏览器操作 |
| --- | --- |
| Motion Studio 248 个预设 | 播放 248 段成品样片。带「可在线编辑」标记的 2D 预设可用 Canvas 制作。空间预设可播放并查看配方。 |
| Video Shotcraft 124 张配方卡 | 播放 150 段成品样片，复制所选样式的原配方。「逐词模糊入场」另提供独立 2D 编辑。 |
| 参考视频和分段配方 | 导入原片、检查时间点、编辑说明并保存为私有草稿。导出含原片的交接 JSON 或旧版纯配方 JSON。 |
| 独立音频 | 查看来源，并联网试听上游单独授权的音频。项目预览视频导出为静音合成画面。 |

草稿、收藏、上传素材保存在当前浏览器。跨设备移动项目时用「导出项目交接包」和「导入交接」。交接包素材合计上限 80 MiB。公共目录由仓库发布。

## 本地运行与维护

```sh
python3 checks/build_pages.py
node checks/verify.cjs
python3 -m http.server 8787 --directory _site
```

也可在生成后双击 `_site/index.html`。随目录保留脚本、封面和视频。原部署包的单文件 HTML 与原生编辑器可继续使用。

1. 浏览器与 MCP 从 `public/data/` 和 `public/catalog.js` 读取同一份清单。维护示例见 [逐词模糊入场的索引与样片](source/catalog/README.md)。
2. 成品视频与封面按原 ID 放在 `_site/previews/motion/` 或 `_site/previews/shot/`。更新分卷后提交 `media-pack/` 的分卷与校验表。项目源代码、许可证、原配方和素材都可在本地重新检验。
3. Pages 的发布源为 GitHub Actions。最新发布应对应默认分支当前提交。构建会检查数据和样片路径，只发布 `_site/`。
4. 工作台代码以原部署包为基础。此发行包未将自有参考视频、私人草稿或本机原生编辑器上传。上游与修改见 [来源说明](SOURCE-NOTICES.md)。

## 验收范围

自动构建校验 398 个视频路径、两库条目 ID、样式引用及可编辑预设默认参数。成品样片、Canvas 运行和证据分析是独立能力，实际浏览器和 Skill 的验证状态随本轮交付说明记录。

# 工作台与 Skill 交接

## 分段配方校正

工作台选择分段并导出「含原片的交接包」。把该 `*.workbench.json` 附给当前的 `$ai-video-storyboard-decomposer`，同时提供下方这段任务说明。已安装的 Skill 可继续按其实际入口导入视频和抽取证据。执行范围为选段配方的证据校正。完整分镜交付沿用 Skill 自带的文件合同。

> 用工作台交接包里的实际原片与时间码，校正该条剪辑配方。先运行 `node bridge/skill-handoff.cjs unpack 输入.workbench.json 临时输出目录`，读取 `skill-input.json` 及附带视频。按当前 Skill 要求读取分镜知识库并用已有媒体验证和取帧脚本核对时段。以可观察事实修正 evidence、visual、shot 和执行 Prompt，明确仍待确认的参数。生成包含原配方 number 和改动字段的 patch.json。运行 `node bridge/skill-handoff.cjs revise 输入.workbench.json patch.json 返回.workbench.json`。交付返回的交接包供工作台导入。

输入改动示例。时间单位为秒，只提供需要变化的字段。

```json
{
  "number": "DUAL-BLUR-TEST",
  "fields": {
    "evidence": "写入已核实的时基、帧或观察记录",
    "prompt": "写入审查后的执行指令"
  }
}
```

脚本校验格式，保留配方编号、来源 ID、原片字节及未修改字段，增加版本。工作台识别已有编号时先确认更新。旧版 `*.recipe.json` 可读写，直到补齐原片前仅作文字参考。

## 浏览器项目

项目包保存原预设及版本、画幅、文字、时序、颜色、素材绑定顺序，以及原始附件。Skill 可用相同 `unpack` 命令读取 `skill-input.json` 与附件。修订项目包时保持 `formatVersion: 1`、`schema: 1` 与附件 ID，修改 `project.clips` 里的声明式参数。工作台通过「导入交接」恢复为独立的本地项目。浏览器不会执行包里的源码或外部 URI。

`import-recipe.cjs` 和 `mcp.cjs` 保留旧版纯配方入口及本机 MCP 工具，使用同一字段校验。CLI 不负责媒体发布。完整分镜 ZIP 与作者 `.motion` 包需分别由所对应的 Skill 制作及验证。

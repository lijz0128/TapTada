[TapTada](README.md) / Evaluation · [中文](#cn)

# What you can verify

**Recorded build** · TapTada 1.0.0 (1280) · iOS 18.6 Simulator · Chinese UI · Synthetic inputs

This page distinguishes the filmed build (1280) from the matching revision (1281). The website is a separate set of browser examples. Neither package distributes the iOS app.

## Follow one result

| Moment in the [English walkthrough](media/TapTada-en.mp4) | What to look for |
| --- | --- |
| 00:03 | Community opens. A search for text to QR leads to a specific card. |
| 00:09 | The trial accepts sample text without a system installation. |
| 00:18 | Pause and scan the QR code. It decodes to **TapTada Studio · Room 203**. |
| 00:22 | The app shows the method for review before saving it. |
| 00:27 | The confirmed method is visible in Library. The system installation step remains separate. |

We recorded the real app in Simulator. The 31-second narrated-by-text edit uses the original 28.3-second screen recording and holds the last frame for readability. The QR code in the exported video was decoded independently. A separate run with Room 308 produced the new text. The public video shows Room 203 only.

## Three things we measured

| Check | 0.8 comparison build | Recorded 1.0 build |
| --- | ---: | ---: |
| New decks with at least two different practical trial tools among the first five cards | 34 of 512 | 512 of 512 |
| First recommended card matched the expected use in a fixed set of Chinese requests | 138 of 204 | 141 of 204 |
| Wrong first card on those same requests | 9 of 204 | 0 of 204 |
| No direct first card on those same requests | 57 of 204 | 63 of 204 |

**How to read this.** The first row checks generated deck orders against a preselected group of practical tools, excluding simple arithmetic and random draws. It measures availability. It says nothing about whether a person wants those cards. The remaining rows use a local replay of the app’s matching behavior. Correct, wrong and no direct card sum to 204 in each column. A request that offers choices without a first recommendation is counted in the last row.

**A harder check.** In a separately held set of 16 follow-up conversations, the recorded build returned the expected first card in 14 cases, a different first card in one, and no direct first card in one. A correct card can still suggest the wrong option. We observed this when the user ruled out rotation. The user could cancel without saving. These small engineering checks do not estimate success for the general public.

## A change after filming

Build 1281 asks again when it detects that its suggestion conflicts with an explicit correction. On the same 16 conversations it returned 13 correct first cards instead of 14. The lost recommendation was the right card with a rejected option highlighted. The number of correct first cards without an incorrect option stayed at **13 of 16**. One wrong card was also replaced by a clarification. Direct recommendations on the fixed 204 stayed unchanged in aggregate.

We would rather ask again than highlight a choice the person ruled out. That decision still needs testing with people. A separate, prewritten set of 64 synthetic conversations showed no aggregate improvement. Both builds still produced one wrong first card and one direct suggestion on a request that called for none.

## What remains unproven

- The recording demonstrates an in-app trial and a saved choice. It does not demonstrate installation or execution in Apple Shortcuts.
- The catalog counts describe available methods. The test above does not validate every file, permission or device combination.
- We have no public release, retention or conversion claim. The private evaluation inputs are excluded. You can run [the browser checks](checks/README.md) independently of the app.

<a id="cn"></a>

# 如何核验演示结果

录屏版本为 TapTada 1.0.0（1280），运行于 iOS 18.6 模拟器，输入为合成资料。后续 1281 的匹配结果单独列出。网页另行制作，公开展示中不含 iOS 安装包。

## 跟着视频看一次结果

[打开中文演示](media/TapTada-zh.mp4)。约第 3 秒进入 Community 搜索，9 秒开始试用，18 秒暂停扫码，应当只读到 **TapTada Studio · Room 203**。第 22 秒核对做法，27 秒从个人库找回。这段示范没有在系统中安装或运行捷径。

31 秒讲解版保留了 28.3 秒的实际屏幕操作，最后一帧稍作停留。导出视频里的二维码已经独立读回。另一次模拟器操作换了 308 房间，结果也随之更新。视频只展示 203 这次。

## 设计改动带来了什么

| 工程检查 | 0.8 对照版 | 录屏所用 1.0 版 |
| --- | ---: | ---: |
| 首五张出现至少两种不同实用试用工具 | 34 / 512 | 512 / 512 |
| 固定中文请求的首张直接推荐正确 | 138 / 204 | 141 / 204 |
| 同组首张直接推荐错误 | 9 / 204 | 0 / 204 |
| 同组未直接给出首张推荐 | 57 / 204 | 63 / 204 |

第一行按预先选定的工具集合核对卡片顺序，排除了简单算术和抽取类。这个数只能说明用户有机会看到可试工具。后三行在本机回放相同请求，每列合计 204。仅列出选择、没有直接推荐也计入最后一行。

**另一组提前封存的 16 段补充对话**中，录屏版本直接找对 14 段，错荐 1 段，未直接推荐 1 段。即使找对了卡片，具体做法仍可能推荐错，例如用户已排除旋转的情况。现场核过，取消后没有新增保存。

## 录屏后的改动

1281 在检测到建议与用户明确纠正相冲突时，会撤回建议继续问。原来 16 段对话中，直接找对卡片从 14 段降到 13 段。少掉的那段原本卡片对，但高亮了用户排除的做法。按「首张卡片正确，且没推错具体选项」计算，两版都是 **13 / 16**。另一次错卡也改为澄清。固定 204 条的汇总结果保持不变。

我们接受多问一次的代价。独立预先写好的另一组 64 段模拟对话，整体表现没有提高，两版都还有 1 次错卡、1 次本应不推荐却给了建议。是否更符合真实用户习惯仍需试用。

这些是工程检查。目录数量不能证明所有版本都已在真机上成功运行。这里不推算市场采用率、真实复用率或上架结果。公开的[网页检查](checks/README.md)可以独立运行，内部评测原题未随仓库分发。

[返回中文主页](README.zh-CN.md)

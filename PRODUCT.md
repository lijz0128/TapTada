[TapTada](README.md) / Product decisions · [中文](#cn)

# The screenshot I never meant to keep

I took a screenshot of a cinema seating chart to send to a friend. Months later, the same picture was still in Photos. My first idea was a faster way to delete screenshots. What I actually wanted was an easy way to share something once and forget about it.

The useful change was giving a familiar gesture a different job. After I assigned a shortcut to Back Tap, two taps took a screenshot and copied it to the clipboard. I could still use the normal controls for the pictures I meant to keep.

This is a personal observation. It gave us a design question. **How do you help someone find a better workflow before they know what to ask for?**

## From ShortCraft to TapTada

Our ShortCraft work explored a conversational agent for iPhone workflows. It separated clarifying the goal, proposing actions, checking a plan and handing over a shortcut. We presented an earlier prototype in the HKUST AI-E Activation Program 2026 finals. That demonstration used preconfigured paths.

The focus of TapTada 1.0 is more specific. It helps people discover existing methods, choose among their supported options, try selected tools, and find the right version again. The assistant in this build matches requests on the device. Open-ended generation is outside the scope of this release.

## Four decisions you can see

| Decision | What a person experiences | What we give up |
| --- | --- | --- |
| Lead with a familiar annoyance | The card says that writing in a selfie looks backwards. A person who has never used an image editor can recognize the problem. | The deck has to get to something relevant quickly. |
| Start with an example or a question | Someone who wants a QR code can search directly. Someone preparing for class can ask in their own words. | A request outside the collection may go unanswered. |
| Let the person try a result | A room number turns into a scannable code before any shortcut is added. | Only a subset of the catalog supports an in-app trial. |
| Separate bookmarking, keeping and installing | A bookmark holds an idea. A saved method records a choice. Apple Shortcuts handles the final addition when a file is available. | There is an extra confirmation before a workflow moves into another app. |

## What we tested when someone changes their mind

A person may start with one photo format, try it, then choose another. The old preview should disappear when the choice changes. Canceling should preserve the last confirmed choice. Returning from a share sheet is insufficient evidence that an installation happened.

This distinction matters when assessing an assistant. It can suggest a relevant card and still misunderstand a detail. The interface gives the person a chance to check the specific version and cancel. [The evaluation](EVIDENCE.md) reports those limits alongside the results.

**The next product question** is about use over time. After a few days, can a new person find the method without help and use it with a different input? We report no retention or adoption claims from simulator runs.

<a id="cn"></a>

# 那张我没想留下的截图

电影开场前，我给朋友发了一张座位图。几个月后，它还在相册里。我一开始想找一种更快的清理办法。仔细想想，有些截图我只想发一次，根本没有保存的需要。

后来，我给轻点背面绑定了一条快捷指令。轻点两下，截图就进了剪贴板，回到聊天框粘贴就行。想留下的截图依旧用原来的按键拍。

这是个人经历。它让我们开始想一个问题。**当用户还不知道手机能这样用，产品怎么帮他发现更合适的办法？**

## 从 ShortCraft 到 TapTada

早期的 ShortCraft 探索对话式自动化，把澄清目的、提出方案、检查方案和交付捷径分开。团队以早期原型参加了 HKUST AI-E Activation Program 2026 决赛，路演采用预设流程。

TapTada 1.0 聚焦在找到现有用法、选择合适版本、试一次和下次复用。当前助手在设备上匹配已有卡片，暂不支持任意需求的自由生成。

## 四个能在界面上看到的取舍

| 设计选择 | 用户能感受到什么 | 代价 |
| --- | --- | --- |
| 先说生活里的麻烦 | 看到「自拍里的字反了」，不用了解图像处理术语也能判断有没有用。 | 推荐必须尽快遇到贴近用户的场景。 |
| 搜得到，也能直接问 | 知道要二维码就搜。只知道上课前想让同学扫网址，也可以说出原话。 | 遇到卡片没覆盖的需求，可能找不到合适做法。 |
| 先给结果 | 用一个房间号现场生成二维码，马上就能扫。 | 只有部分卡片支持直接试用。 |
| 区分收藏、保存、系统添加 | 收藏先留想法。保存记录所选做法。若提供文件，还需用户在系统里确认添加。 | 跨应用交接多一步确认。 |

## 用户改口后会发生什么

试完一种图片格式又换了主意，旧预览就应该退出。取消本次选择，之前确认的版本应当保留。关掉分享面板，也不能据此告诉用户已经安装。

助手可能找对了用途，却理解错了一个细节。因此要把具体版本展示出来，允许改选或取消。[评估记录](EVIDENCE.md#cn)把错误建议、试用与系统添加分开核对。

下一步要观察的是，过几天遇到相似的问题，第一次用的人能否独立找回原先的做法，换一份输入再用。模拟器无法回答用户是否真的会回来。

[返回中文主页](README.zh-CN.md)

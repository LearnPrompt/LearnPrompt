# LearnPrompt

中文文档 | [English](./README.en.md) | [日本語](./README.ja.md)

我是卡尔，一个兴趣使然的古法AI码农，长期做AI工具实测、内容创作、开源教程和Agent工作流。

AI对我来说，已经从聊天窗口变成了工作台：学新东西、写代码、整理资料、做PPT、搭自动化，都能在这里发生。

**永远保持好奇。**

这句话是我做LearnPrompt、AI沃茨和Carl Skills的底层原因。我不太想只追热点，也不太想把新工具讲成发布会摘要。

我更关心普通人拿到这些工具以后，能不能真的多做成一些事。

👉 教程官网：[learnprompt.pro](https://www.learnprompt.pro) · 项目全景与一键安装：[learnprompt.pro/skills](https://www.learnprompt.pro/skills/) · 本地运行与贡献：[starlight/README.md](./starlight/README.md)

---

## 我在做的事

### Awesome Seedance & GoodCase · 证据驱动的 AI 提示语案例库

看清什么真有效，关注持续产出的人。

**Awesome Seedance** 收录 1000+ 溯源到原帖的 Seedance 2.5 / 2.0 提示语案例、490+ 跨模型复测记录、27 套可复用模板与 80+ 可安装视频 Skill，每天从 [goodcase.ai](https://goodcase.ai/) 自动同步。配套的 **GoodCase 开源站点版** `clone` 即可跑起同款界面，也带一个零密钥可查询真实案例的 Agent Skill。

```bash
npx skills add LearnPrompt/goodcase --skill goodcase
```

[![awesome-seedance](https://img.shields.io/github/stars/LearnPrompt/awesome-seedance?style=flat&label=Awesome%20Seedance)](https://github.com/LearnPrompt/awesome-seedance)
[![goodcase](https://img.shields.io/github/stars/LearnPrompt/goodcase?style=flat&label=GoodCase%20OSS)](https://github.com/LearnPrompt/goodcase)
[![Site](https://img.shields.io/badge/site-goodcase.ai-orange)](https://goodcase.ai/)

---

### LearnPrompt · 永久免费开源的中文 AI 实战教程

LearnPrompt 是我的来时路，也是这个账号最早的公共项目。它是一套持续维护的中文 AI 学习路径，覆盖 Claude Code、Codex、OpenClaw、Hermes、Agent 工程、Agent Skills、Loop Engineering、Obsidian AI、提示语工程、AI 视频工作流与 Stable Diffusion 等主题，中英双语同步维护。

如果你是第一次系统学习 AI，可以从这里开始。

[![LearnPrompt](https://img.shields.io/github/stars/LearnPrompt/LearnPrompt?style=flat&label=LearnPrompt)](https://github.com/LearnPrompt/LearnPrompt)
[![Website](https://img.shields.io/website?down_message=offline&up_message=learnprompt.pro&url=https%3A%2F%2Fwww.learnprompt.pro)](https://www.learnprompt.pro)

官网：[learnprompt.pro](https://www.learnprompt.pro)

---

### AI News Radar · 24 小时 AI 信息雷达

AI 更新太快了，头大的是信息多到没法好好看。

AI News Radar 里的伯乐 Skill，用 GitHub Actions、网页和自动化摘要，把 AI/tech 信息源变成一个可以持续运行的雷达。它能判断一个新的信息源，设置 7 天冷静期判断内容值不值得长期追更，会不会跟你现有信息流有内容重复，如果值得，应该怎么接进来最稳定。

它服务的是一个很朴素的需求：

**少刷一点，把注意力留给真正值得看的变化。**

```bash
npx skills add LearnPrompt/ai-news-radar -g
```

[![ai-news-radar](https://img.shields.io/github/stars/LearnPrompt/ai-news-radar?style=flat&label=AI%20News%20Radar)](https://github.com/LearnPrompt/ai-news-radar)
[![Radar](https://img.shields.io/badge/radar-online-brightgreen)](https://learnprompt.github.io/ai-news-radar/)

---

### Humanize PPT · 先让 PPT 像是人在讲，再用工具生成

很多 AI 做 PPT 的问题，出在第一页之前。材料刚丢进去，就被压成一堆无聊的提纲，这样用的 HTML PPT Skill 再好也没用。

Humanize PPT 读取了 50 多期 TED 演讲，先处理主线、听众获得感和讲述顺序，再进入具体的 PPT 制作。

```bash
npx skills add LearnPrompt/humanize-ppt -g
```

[![humanize-ppt](https://img.shields.io/github/stars/LearnPrompt/humanize-ppt?style=flat&label=humanize-ppt)](https://github.com/LearnPrompt/humanize-ppt)
[![Demo](https://img.shields.io/badge/demo-online-brightgreen)](https://learnprompt.github.io/humanize-ppt/)

---

### 鲁班 · 把能用的 Skill 打磨成公共资产

你写了一个 skill，自己用着挺好，发出去却没人装。鲁班把它当作品收进工坊：验料、访行、过尺、慢刨、回炉，五个动作，每一刀都要过验证门，改完给你一份带证据的打磨报告。

它的第一单活，是把 ai-news-radar 从 v0.6 打磨到 v0.7.0，一个对话内 4 个 PR 全部合并。

```bash
npx skills add LearnPrompt/luban-skill -g
```

[![luban](https://img.shields.io/github/stars/LearnPrompt/luban-skill?style=flat&label=鲁班%20luban)](https://github.com/LearnPrompt/luban-skill)
[![skills.sh](https://skills.sh/b/LearnPrompt/luban-skill)](https://skills.sh/LearnPrompt/luban-skill)

---

### 方法论与思考 Skill · 把好方法装进 Agent

- **Andrej Karpathy Skills**：把 Karpathy 这几年公开聊过的方法论整理成 14 个可安装的 Agent Skills，自动化研究循环、idea 文件、LLM 模拟辩论、元反思和写代码的行为准则都在里面。
- **戒指老爷爷 · laoyeye**：21 件辅助思考的提示语和 skill 原文逐字收录，覆盖问清问题、学习、解决问题、决策、动手和认识你自己，敲 `/laoyeye` 让老爷爷指路。
- **QBS**：从问题出发，让 AI 找书、完整读相关章节、制作并试跑 Skill，不熟悉一个领域也能开始。

[![karpathy-skills](https://img.shields.io/github/stars/LearnPrompt/andrej-karpathy-skills?style=flat&label=Karpathy%20Skills)](https://github.com/LearnPrompt/andrej-karpathy-skills)
[![laoyeye](https://img.shields.io/github/stars/LearnPrompt/laoyeye?style=flat&label=戒指老爷爷%20laoyeye)](https://github.com/LearnPrompt/laoyeye)
[![qbs](https://img.shields.io/github/stars/LearnPrompt/qbs?style=flat&label=QBS)](https://github.com/LearnPrompt/qbs)

---

### Skillrush Town · 淘金小镇

淘金小镇从 ClawHub Top100 开始，记录每天哪些 AI skill 在上升，并逐步扩展到 Claude Code 更新日志、AA Index 模型排行等公开信息源。

**这个项目保留下来的，是一套公开信息源监控方法：固定抓取口径、每天留快照、做历史对比、生成报告，再把结果贴到一个 GitHub Pages 页上。**

[![skillrush-town](https://img.shields.io/github/stars/LearnPrompt/skillrush-town?style=flat&label=Skillrush%20Town)](https://github.com/LearnPrompt/skillrush-town)
[![Town](https://img.shields.io/badge/town-online-brightgreen)](https://learnprompt.github.io/skillrush-town/)

---

### 班门家族 · 一组以中国工匠命名的 skills

我把反复被验证过的方法论，做成了一组以人物命名的 skills。一个名字，一门手艺：

- **鲁班**，把“能用的 skill”打磨成能被装、能传播、能验证的公共资产；
- **阿福**，站在 Obsidian 收件箱门口的管家，Inbox 到日历一条线；
- **搭子**，Claude Code 管规划审查，Codex 管实现收尾，一张 Session Receipt 记账；
- **庖丁**，零 API 拆解任何博主的爆款打法，蒸馏成可安装的内容教练；
- **蔡伦**，把对话里聊出来的结论，3 秒造成一页能传阅的纸；
- **愚公**，别再一轮轮手动催 Agent，把山交给一个会自己挖的循环；
- **Irasutoya 配图**，把文章里最值钱的判断，变成一张会吐槽的 Irasutoya 反应人物图。

名字背故事，定位背痛苦。重度 Agent 用户还有 **CC Harness 六件套**：记忆、压缩、验证、调度，一行命令全装上。

[![luban](https://img.shields.io/github/stars/LearnPrompt/luban-skill?style=flat&label=鲁班%20luban)](https://github.com/LearnPrompt/luban-skill)
[![cc-harness](https://img.shields.io/github/stars/LearnPrompt/cc-harness-skills?style=flat&label=CC%20Harness)](https://github.com/LearnPrompt/cc-harness-skills)
[![afu](https://img.shields.io/github/stars/LearnPrompt/afu-llm-todo?style=flat&label=阿福%20afu)](https://github.com/LearnPrompt/afu-llm-todo)
[![partner](https://img.shields.io/github/stars/LearnPrompt/partner-skill?style=flat&label=搭子%20partner)](https://github.com/LearnPrompt/partner-skill)
[![paoding](https://img.shields.io/github/stars/LearnPrompt/paoding-skill?style=flat&label=庖丁%20paoding)](https://github.com/LearnPrompt/paoding-skill)
[![cailun](https://img.shields.io/github/stars/LearnPrompt/cailun-skill?style=flat&label=蔡伦%20cailun)](https://github.com/LearnPrompt/cailun-skill)
[![yugong](https://img.shields.io/github/stars/LearnPrompt/loop-engineering?style=flat&label=愚公%20loop)](https://github.com/LearnPrompt/loop-engineering)
[![irasutoya](https://img.shields.io/github/stars/LearnPrompt/carl-irasutoya-illustrations?style=flat&label=Irasutoya%20%E9%85%8D%E5%9B%BE)](https://github.com/LearnPrompt/carl-irasutoya-illustrations)

---

### 视觉、动效与影像创作套件

把设计判断、动效画风和视频剪辑流程拆成可复用的 Skill：

- **Carl Motion**：29 种动态图形画风，每种配可复制提示语、24 支动态预览、20 套渲染引擎与交付质检门；
- **Carl Design**：面向视觉与影像创作者的配色判断、海报改稿、电影动画导演编排、成片审查与 3D 骨骼绑定；
- **Vibecoding Humanizer**：给 vibe coding 产物去 AI 味（3D / SVG / HTML / UI 四种模式）；
- **大剪辑 · carl-video-cut**：把真人口播、项目文档、录屏或讲解稿做成代码渲染 1080p 成片；
- **Carl 3D PPT**：把演讲做成 100% 离线单文件 3D HTML 演示文稿。

[![carl-motion](https://img.shields.io/github/stars/LearnPrompt/carl-motion?style=flat&label=Carl%20Motion)](https://github.com/LearnPrompt/carl-motion)
[![carl-design](https://img.shields.io/github/stars/LearnPrompt/carl-design?style=flat&label=Carl%20Design)](https://github.com/LearnPrompt/carl-design)
[![vibecoding-humanizer](https://img.shields.io/github/stars/LearnPrompt/vibecoding-humanizer?style=flat&label=Vibecoding%20Humanizer)](https://github.com/LearnPrompt/vibecoding-humanizer)
[![carl-video-cut](https://img.shields.io/github/stars/LearnPrompt/carl-video-cut?style=flat&label=carl-video-cut)](https://github.com/LearnPrompt/carl-video-cut)
[![carl-3d-ppt](https://img.shields.io/github/stars/LearnPrompt/carl-3d-ppt?style=flat&label=Carl%203D%20PPT)](https://github.com/LearnPrompt/carl-3d-ppt)

---

### 工作台小件与 Carl Skills 总索引

- **工作台小件**：`bugu` 在 agent 干长活时用声音报状态并防 Mac 休眠，`carl-weread` 按你卡住的问题推荐今天读哪一节，`x-article-publisher` 把飞书或本地 Markdown 一键变成 X Article 草稿。
- **Carl Skills**：把日常千万 token 实测里长出来的 AI workflows 沉淀下来，做同门 skill 的总索引。

[![carl-skills](https://img.shields.io/github/stars/LearnPrompt/carl-skills?style=flat&label=Carl%20Skills)](https://github.com/LearnPrompt/carl-skills)
[![bugu](https://img.shields.io/github/stars/LearnPrompt/bugu?style=flat&label=布谷%20bugu)](https://github.com/LearnPrompt/bugu)
[![weread](https://img.shields.io/github/stars/LearnPrompt/carl-weread?style=flat&label=carl-weread)](https://github.com/LearnPrompt/carl-weread)
[![x-article](https://img.shields.io/github/stars/LearnPrompt/x-article-publisher-skill?style=flat&label=x-article-publisher)](https://github.com/LearnPrompt/x-article-publisher-skill)

---

## 我相信的几件事

**先做出来，再谈方法。** 我不太相信隔空判断一个 AI 工具好不好用。模型也不能光看排行榜。它要接入真实任务，能帮我写出一篇稿子，改完一个代码项目、整理出复盘资料，才算过了第一关。

**教程要给普通人留台阶。** LearnPrompt 从一开始就为刚接触 AI 的人而生。看完以后能多试一步，多跑通一个案例，比记住一堆概念更重要。

**工作流值得被保存。** 一次聊天会消失，一篇文章会过期。被验证过的 workflow 可以留下来，被复用，被修改，也可以交给 Agent 继续跑。

---

## 这个仓库是什么

这里既是 GitHub 账号 `LearnPrompt` 的默认 Profile README，也是 LearnPrompt 开源 AI 教程站的项目仓库。

- **看教程**：直接访问 [learnprompt.pro](https://www.learnprompt.pro)（旧版归档保留在 `legacy/v1` 分支与 `v1.learnprompt.pro`）。
- **本地运行与参与贡献**：当前主站源码位于 `starlight/`，构建与验收步骤见 [starlight/README.md](./starlight/README.md)。

新版 LearnPrompt 继续免费开源，围绕真实工作场景演进：

- 从工具入门，走向真实任务（研究、写稿、做 PPT、改代码、整理知识库、搭 Agent 工作台）。
- 从静态教程，走向可更新的 workflow（配套 skill、脚本、案例证据包与可复用流程）。
- 从学会某个工具，走向搭建自己的 AI 工作台（把 ChatGPT、Claude Code、Codex、Hermes、OpenClaw、Obsidian、飞书放进同一套工作流）。

---

## 找到我

**公众号/视频号**：「卡尔的AI沃茨」

<img src="starlight/public/images/wechat-qrcode.jpg" width="160" alt="公众号二维码">

**社交平台**：[B站](https://space.bilibili.com/1820008345) · [小红书](https://xhslink.com/m/AUj3yYs85qi) · [X](https://x.com/aiwarts) · [即刻](https://okjk.co/mO7Cg4) · [YouTube](https://www.youtube.com/@aiwarts101) · [Instagram](https://www.instagram.com/carllee2077)

**交流与反馈**：你可以添加微信 `aiwarts101`，或在 GitHub 提交 [issue](https://github.com/LearnPrompt/LearnPrompt/issues)。

**邮箱合作**：[carl@goodcase.ai](mailto:carl@goodcase.ai)

## Star History

[![Star History Chart](https://raw.githubusercontent.com/LearnPrompt/LearnPrompt/star-history/assets/star-history.svg)](https://star-history.com/#LearnPrompt/awesome-seedance&LearnPrompt/LearnPrompt&LearnPrompt/ai-news-radar&LearnPrompt/humanize-ppt&LearnPrompt/luban-skill&Date)

## Reference

编写本教程时参考了以下教程或文档的内容和示例，感谢创作者们的付出：

1. [Learn Prompting](https://learnprompting.org/zh-Hans/)
2. [KKKKhazix/khazix-skills](https://github.com/KKKKhazix/khazix-skills)
3. [alchaincyf/alchaincyf](https://github.com/alchaincyf/alchaincyf)
4. [op7418/guizang-ppt-skill](https://github.com/op7418/guizang-ppt-skill)

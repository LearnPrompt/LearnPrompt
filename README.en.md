# LearnPrompt

[中文文档](./README.md) | English | [日本語](./README.ja.md)

I’m Carl, an old-school AI builder driven mostly by curiosity. I spend my time testing AI tools in real workflows, creating content, writing open-source tutorials, and building agent-based workflows.

For me, AI has moved far beyond the chat box. It has become a workbench where I learn new things, write code, organize research, build decks, and automate the boring parts.

**Stay curious, always.**

That is the reason I keep building LearnPrompt, AI Warts, and Carl Skills. I don’t want to chase every hot trend, and I don’t want to turn new tools into launch-event summaries.

What I care about is simpler: when ordinary people get access to these tools, can they actually get more meaningful work done?

👉 Website: [learnprompt.pro/en](https://www.learnprompt.pro/en/) · Project matrix & Skills: [learnprompt.pro/en/skills](https://www.learnprompt.pro/en/skills/) · Local dev & contributing: [starlight/README.md](./starlight/README.md)

---

## What I’m building

### Awesome Seedance & GoodCase · Evidence-led AI Prompt Case Library

See what actually holds up, and follow creators who keep shipping.

**Awesome Seedance** collects 1000+ Seedance 2.5 / 2.0 prompt cases traced to original posts, 490+ cross-model retest runs, 27 copy-ready templates, and 80+ installable AI-video Skills synced daily from [goodcase.ai](https://goodcase.ai/). The companion **GoodCase open-source site** lets you clone and run the same UI locally, complete with a zero-API-key Agent Skill to search real cases.

```bash
npx skills add LearnPrompt/goodcase --skill goodcase
```

[![awesome-seedance](https://img.shields.io/github/stars/LearnPrompt/awesome-seedance?style=flat&label=Awesome%20Seedance)](https://github.com/LearnPrompt/awesome-seedance)
[![goodcase](https://img.shields.io/github/stars/LearnPrompt/goodcase?style=flat&label=GoodCase%20OSS)](https://github.com/LearnPrompt/goodcase)
[![Site](https://img.shields.io/badge/site-goodcase.ai-orange)](https://goodcase.ai/)

---

### LearnPrompt · A Permanently Free, Open-Source AI Practice Guide

LearnPrompt is where I started, and it is still the earliest public project behind this account. It is a continuously maintained bilingual (Chinese & English) AI learning path covering Claude Code, Codex, OpenClaw, Hermes, Agent Engineering, Agent Skills, Loop Engineering, Obsidian AI, Prompting & Reliability, AI Video Workflows, and Stable Diffusion.

If you are learning AI systematically for the first time, start here.

[![LearnPrompt](https://img.shields.io/github/stars/LearnPrompt/LearnPrompt?style=flat&label=LearnPrompt)](https://github.com/LearnPrompt/LearnPrompt)
[![Website](https://img.shields.io/website?down_message=offline&up_message=learnprompt.pro&url=https%3A%2F%2Fwww.learnprompt.pro)](https://www.learnprompt.pro/en/)

Website: [learnprompt.pro/en](https://www.learnprompt.pro/en/)

---

### AI News Radar · A 24-Hour Radar for AI Updates

AI moves too fast. The real problem is not a lack of information, but having too much of it to read properly.

The Scout Skill inside AI News Radar turns AI and tech sources into a continuously running radar with GitHub Actions, web pages, and automated summaries. It evaluates a new source through a 7-day cooling-off period, checks whether it overlaps with existing feeds, and picks the most stable way to plug it in.

It serves a plain need:

**Scroll less. Save attention for the changes that actually matter.**

```bash
npx skills add LearnPrompt/ai-news-radar -g
```

[![ai-news-radar](https://img.shields.io/github/stars/LearnPrompt/ai-news-radar?style=flat&label=AI%20News%20Radar)](https://github.com/LearnPrompt/ai-news-radar)
[![Radar](https://img.shields.io/badge/radar-online-brightgreen)](https://learnprompt.github.io/ai-news-radar/)

---

### Humanize PPT · Make the Deck Sound Like a Human Before Generating Slides

Many AI-generated decks go wrong before the first slide is made. Raw material is dropped in and immediately flattened into a boring outline.

Humanize PPT studied more than 50 TED talks and shapes the narrative arc, audience payoff, and speaking order before any concrete slide production begins.

```bash
npx skills add LearnPrompt/humanize-ppt -g
```

[![humanize-ppt](https://img.shields.io/github/stars/LearnPrompt/humanize-ppt?style=flat&label=humanize-ppt)](https://github.com/LearnPrompt/humanize-ppt)
[![Demo](https://img.shields.io/badge/demo-online-brightgreen)](https://learnprompt.github.io/humanize-ppt/)

---

### Luban · Polishing a Working Skill into a Public Asset

You wrote a skill that works fine for you, but nobody installs it. Luban treats it as craft: inspect the material, survey the trade, take measurements, plane slowly, refire — five moves, every cut gated by verification, ending with an evidence-backed polishing report.

Its first job took `ai-news-radar` from v0.6 to v0.7.0, with four PRs merged in a single conversation.

```bash
npx skills add LearnPrompt/luban-skill -g
```

[![luban](https://img.shields.io/github/stars/LearnPrompt/luban-skill?style=flat&label=Luban)](https://github.com/LearnPrompt/luban-skill)
[![skills.sh](https://skills.sh/b/LearnPrompt/luban-skill)](https://skills.sh/LearnPrompt/luban-skill)

---

### Thinking & Methodology Skills · Install Proven Ways of Thinking

- **Andrej Karpathy Skills**: 14 installable Agent Skills distilled from Karpathy’s public talks and posts — automated research loops, idea files, LLM debate simulation, meta-reflection, and coding guidelines.
- **laoyeye (Ring Grandpa)**: 21 thinking prompts and skills preserved verbatim for framing questions, learning, problem solving, decision making, and execution. Type `/laoyeye` when stuck.
- **QBS**: Start from a real question and let AI find books, read the relevant chapters in full, and build and test a reusable Skill.

[![karpathy-skills](https://img.shields.io/github/stars/LearnPrompt/andrej-karpathy-skills?style=flat&label=Karpathy%20Skills)](https://github.com/LearnPrompt/andrej-karpathy-skills)
[![laoyeye](https://img.shields.io/github/stars/LearnPrompt/laoyeye?style=flat&label=laoyeye)](https://github.com/LearnPrompt/laoyeye)
[![qbs](https://img.shields.io/github/stars/LearnPrompt/qbs?style=flat&label=QBS)](https://github.com/LearnPrompt/qbs)

---

### Skillrush Town · Tracking Rising AI Skills

Skillrush Town started with the ClawHub Top 100 and expanded to Claude Code changelogs and model leaderboards like AA Index.

**What remains is a public-source monitoring workflow: fixed collection rules, daily snapshots, historical comparison, generated reports, and a GitHub Pages view.**

[![skillrush-town](https://img.shields.io/github/stars/LearnPrompt/skillrush-town?style=flat&label=Skillrush%20Town)](https://github.com/LearnPrompt/skillrush-town)
[![Town](https://img.shields.io/badge/town-online-brightgreen)](https://learnprompt.github.io/skillrush-town/)

---

### The Craftsman Family · Skills Named After Chinese Artisans

Repeatedly tested methodologies packaged as persona-named skills — one name, one craft:

- **Luban**, polishes a working skill into a shareable, verifiable public asset;
- **Afu**, turns an Obsidian inbox into a living wiki and weekly action cards;
- **Partner**, Claude Code plans and reviews while Codex implements and closes, tracked by a Session Receipt;
- **Paoding**, zero-API breakdown of any creator’s hit playbook into an installable content coach;
- **Cailun**, turns conversation takeaways into a single-file shareable HTML sheet in seconds;
- **Yugong (Loop Engineering)**, replaces manual nudging with a verified self-running loop;
- **Irasutoya Illustrations**, turns sharp editorial takeaways into expressive reaction illustrations.

For heavy agent users, **CC Harness** bundles memory, compaction, verification, routing, and orchestration in one command.

[![luban](https://img.shields.io/github/stars/LearnPrompt/luban-skill?style=flat&label=Luban)](https://github.com/LearnPrompt/luban-skill)
[![cc-harness](https://img.shields.io/github/stars/LearnPrompt/cc-harness-skills?style=flat&label=CC%20Harness)](https://github.com/LearnPrompt/cc-harness-skills)
[![afu](https://img.shields.io/github/stars/LearnPrompt/afu-llm-todo?style=flat&label=Afu)](https://github.com/LearnPrompt/afu-llm-todo)
[![partner](https://img.shields.io/github/stars/LearnPrompt/partner-skill?style=flat&label=Partner)](https://github.com/LearnPrompt/partner-skill)
[![paoding](https://img.shields.io/github/stars/LearnPrompt/paoding-skill?style=flat&label=Paoding)](https://github.com/LearnPrompt/paoding-skill)
[![cailun](https://img.shields.io/github/stars/LearnPrompt/cailun-skill?style=flat&label=Cailun)](https://github.com/LearnPrompt/cailun-skill)
[![yugong](https://img.shields.io/github/stars/LearnPrompt/loop-engineering?style=flat&label=Yugong%20Loop)](https://github.com/LearnPrompt/loop-engineering)
[![irasutoya](https://img.shields.io/github/stars/LearnPrompt/carl-irasutoya-illustrations?style=flat&label=Irasutoya)](https://github.com/LearnPrompt/carl-irasutoya-illustrations)

---

### Visual, Motion & Video Creator Suite

Reusable skills for visual direction, motion graphics, and code-rendered video:

- **Carl Motion**: 29 motion-graphics styles with copy-paste prompts, 24 animated previews, 20 render engines, and a delivery gate;
- **Carl Design**: color logic, poster revision, film & animation direction, cut review, low-poly 3D, and rigging;
- **Vibecoding Humanizer**: strips generic AI polish across 3D, SVG, HTML, and UI modes;
- **carl-video-cut**: turns talking-head footage, docs, and screen recordings into code-rendered 1080p videos;
- **Carl 3D PPT**: turns talks into 100% offline single-file 3D HTML presentations.

[![carl-motion](https://img.shields.io/github/stars/LearnPrompt/carl-motion?style=flat&label=Carl%20Motion)](https://github.com/LearnPrompt/carl-motion)
[![carl-design](https://img.shields.io/github/stars/LearnPrompt/carl-design?style=flat&label=Carl%20Design)](https://github.com/LearnPrompt/carl-design)
[![vibecoding-humanizer](https://img.shields.io/github/stars/LearnPrompt/vibecoding-humanizer?style=flat&label=Vibecoding%20Humanizer)](https://github.com/LearnPrompt/vibecoding-humanizer)
[![carl-video-cut](https://img.shields.io/github/stars/LearnPrompt/carl-video-cut?style=flat&label=carl-video-cut)](https://github.com/LearnPrompt/carl-video-cut)
[![carl-3d-ppt](https://img.shields.io/github/stars/LearnPrompt/carl-3d-ppt?style=flat&label=Carl%203D%20PPT)](https://github.com/LearnPrompt/carl-3d-ppt)

---

### Workbench Utilities & Carl Skills Index

- **Workbench Utilities**: `bugu` sounds audio beacons for long-running coding agents and prevents Mac sleep; `carl-weread` recommends one WeRead section matched to your current problem; `x-article-publisher` turns Feishu or Markdown into X Article drafts with media intact.
- **Carl Skills**: central index of real-world AI workflows grown from daily production use.

[![carl-skills](https://img.shields.io/github/stars/LearnPrompt/carl-skills?style=flat&label=Carl%20Skills)](https://github.com/LearnPrompt/carl-skills)
[![bugu](https://img.shields.io/github/stars/LearnPrompt/bugu?style=flat&label=bugu)](https://github.com/LearnPrompt/bugu)
[![weread](https://img.shields.io/github/stars/LearnPrompt/carl-weread?style=flat&label=carl-weread)](https://github.com/LearnPrompt/carl-weread)
[![x-article](https://img.shields.io/github/stars/LearnPrompt/x-article-publisher-skill?style=flat&label=x-article-publisher)](https://github.com/LearnPrompt/x-article-publisher-skill)

---

## A Few Things I Believe

**Build first, then talk about methodology.** Benchmarks alone don’t tell you whether a tool works. It has to pass a real task — writing a draft, updating a codebase, or organizing a retrospective.

**Tutorials should give ordinary people real stepping stones.** LearnPrompt was created for beginners. Taking one extra step and running one real case matters more than memorizing jargon.

**Workflows deserve to be saved.** A chat disappears and an article ages. A verified workflow can stay, be reused, be improved, and be handed to an Agent.

---

## What This Repository Is

This repository is both the default Profile README for the `LearnPrompt` GitHub account and the source repo for the open-source LearnPrompt tutorial site.

- **Read the guides**: visit [learnprompt.pro/en](https://www.learnprompt.pro/en/) (the v1 archive remains on branch `legacy/v1` and `v1.learnprompt.pro`).
- **Run locally & contribute**: the active site lives under `starlight/`; see [starlight/README.md](./starlight/README.md) for local dev, build, and checks.

LearnPrompt stays free and open source, evolving around real work:

- From tool catalogs to real tasks (research, writing, presentations, coding, knowledge bases, and agent workbenches).
- From static articles to updateable workflows paired with skills, scripts, and verifiable showcase packs.
- From isolated tools to one integrated AI workbench across ChatGPT, Claude Code, Codex, Hermes, OpenClaw, Obsidian, and Feishu.

---

## Find Me

**WeChat Official Account / Channels:** 卡尔的AI沃茨

<img src="starlight/public/images/wechat-qrcode.jpg" width="160" alt="WeChat QR code">

**Social:** [Bilibili](https://space.bilibili.com/1820008345) · [Xiaohongshu](https://xhslink.com/m/AUj3yYs85qi) · [X](https://x.com/aiwarts) · [Jike](https://okjk.co/mO7Cg4) · [YouTube](https://www.youtube.com/@aiwarts101) · [Instagram](https://www.instagram.com/carllee2077)

**Feedback and discussion:** add me on WeChat at `aiwarts101`, or open an [issue](https://github.com/LearnPrompt/LearnPrompt/issues) on GitHub.

**Business inquiries:** [carl@goodcase.ai](mailto:carl@goodcase.ai)

## Star History

[![Star History Chart](https://raw.githubusercontent.com/LearnPrompt/LearnPrompt/star-history/assets/star-history.svg)](https://star-history.com/#LearnPrompt/awesome-seedance&LearnPrompt/LearnPrompt&LearnPrompt/ai-news-radar&LearnPrompt/humanize-ppt&LearnPrompt/luban-skill&Date)

## Reference

The following tutorials and documents were referenced while building this project. Thanks to their creators:

1. [Learn Prompting](https://learnprompting.org/zh-Hans/)
2. [KKKKhazix/khazix-skills](https://github.com/KKKKhazix/khazix-skills)
3. [alchaincyf/alchaincyf](https://github.com/alchaincyf/alchaincyf)
4. [op7418/guizang-ppt-skill](https://github.com/op7418/guizang-ppt-skill)

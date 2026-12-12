# LearnPrompt

[中文文档](./README.md) | [English](./README.en.md) | 日本語

好奇心のままに AI ツールを実戦検証し、コンテンツ制作・オープンソース教材・Agent ワークフローを作り続けている Carl です。

私にとって AI はチャット画面を超え、学び・開発・リサーチ・スライド制作・自動化をこなすワークベンチになりました。

**常に好奇心を持ち続ける。**

これが LearnPrompt・AI Warts・Carl Skills を続けている理由です。単なる新機能まとめではなく、「普通の人がツールを手にして、実際に一歩多くやり切れるか」を大切にしています。

👉 公式サイト：[learnprompt.pro](https://www.learnprompt.pro) · プロジェクト一覧＆Skills：[learnprompt.pro/en/skills](https://www.learnprompt.pro/en/skills/) · ローカル起動・コントリビュート：[starlight/README.md](./starlight/README.md)

---

## 作っているもの

### Awesome Seedance & GoodCase · 検証ベースの AI プロンプト事例集

実際に再現できるものを見極め、継続して発信するクリエイターを追うためのデータベースです。

**Awesome Seedance** は元投稿まで遡れる 1000+ 件の Seedance 2.5 / 2.0 事例、490+ 回のクロスモデル再検証、27 個のテンプレート、80+ 個の導入可能な動画 Skill を収録し、[goodcase.ai](https://goodcase.ai/) から毎日同期しています。**GoodCase オープンソース版** は `clone` ですぐ同じ UI を動かせ、API キー不要で事例検索できる Agent Skill も同梱しています。

```bash
npx skills add LearnPrompt/goodcase --skill goodcase
```

[![awesome-seedance](https://img.shields.io/github/stars/LearnPrompt/awesome-seedance?style=flat&label=Awesome%20Seedance)](https://github.com/LearnPrompt/awesome-seedance)
[![goodcase](https://img.shields.io/github/stars/LearnPrompt/goodcase?style=flat&label=GoodCase%20OSS)](https://github.com/LearnPrompt/goodcase)
[![Site](https://img.shields.io/badge/site-goodcase.ai-orange)](https://goodcase.ai/)

---

### LearnPrompt · 永久無料のオープンソース AI 実践ガイド

このアカウントで最初に始めた公開プロジェクトです。Claude Code、Codex、OpenClaw、Hermes、Agent 設計、Agent Skills、Loop Engineering、Obsidian AI、プロンプト実践、AI 動画ワークフロー、Stable Diffusion まで、中国語・英語で継続メンテナンスしています。

体系的に AI を学び始めたい方の最初の入口としてどうぞ。

[![LearnPrompt](https://img.shields.io/github/stars/LearnPrompt/LearnPrompt?style=flat&label=LearnPrompt)](https://github.com/LearnPrompt/LearnPrompt)
[![Website](https://img.shields.io/website?down_message=offline&up_message=learnprompt.pro&url=https%3A%2F%2Fwww.learnprompt.pro)](https://www.learnprompt.pro)

公式サイト：[learnprompt.pro](https://www.learnprompt.pro)

---

### AI News Radar · 24 時間 AI 情報レーダー

情報過多の中で「本当に追うべき変化」だけに集中するための自動レーダーです。GitHub Actions と Web UI、そして新しい情報源を 7 日間観察して重複や価値を見極める Scout Skill を組み合わせています。

**スクロールを減らし、本質的な変化に時間を使う。**

```bash
npx skills add LearnPrompt/ai-news-radar -g
```

[![ai-news-radar](https://img.shields.io/github/stars/LearnPrompt/ai-news-radar?style=flat&label=AI%20News%20Radar)](https://github.com/LearnPrompt/ai-news-radar)
[![Radar](https://img.shields.io/badge/radar-online-brightgreen)](https://learnprompt.github.io/ai-news-radar/)

---

### Humanize PPT · スライド生成の前に「人が話す構成」を整える

AI 製スライドの失敗は 1 枚目の前に起きます。素材をそのまま平板な箇条書きに圧縮してしまうからです。Humanize PPT は 50 本以上の TED トークの語りを参考に、論旨・聞き手の持ち帰り・話す順序を先に設計してからスライドを作ります。

```bash
npx skills add LearnPrompt/humanize-ppt -g
```

[![humanize-ppt](https://img.shields.io/github/stars/LearnPrompt/humanize-ppt?style=flat&label=humanize-ppt)](https://github.com/LearnPrompt/humanize-ppt)
[![Demo](https://img.shields.io/badge/demo-online-brightgreen)](https://learnprompt.github.io/humanize-ppt/)

---

### Luban（魯班） · 自分用の Skill を公開資産に磨き上げる

自分では使えても他人にインストールされない Skill を、5 段階の検証ゲートで磨き上げ、根拠付きの仕上げレポートを返すワークショップ型 Skill です。初回実践では `ai-news-radar` を v0.6 から v0.7.0 へ引き上げ、1 会話内で 4 本の PR をマージしました。

```bash
npx skills add LearnPrompt/luban-skill -g
```

[![luban](https://img.shields.io/github/stars/LearnPrompt/luban-skill?style=flat&label=Luban)](https://github.com/LearnPrompt/luban-skill)
[![skills.sh](https://skills.sh/b/LearnPrompt/luban-skill)](https://skills.sh/LearnPrompt/luban-skill)

---

### 思考・方法論 Skills · 実績ある考え方を Agent に組み込む

- **Andrej Karpathy Skills**：Karpathy の公開発信から抽出した 14 個の Agent Skills（自動リサーチ循環、idea ファイル、LLM 討論、メタ内省、コーディング指針）。
- **laoyeye（指輪のおじいちゃん）**：問いの立て方・学習・問題解決・意思決定・実行を支える 21 のプロンプトと Skill を原文そのまま収録。
- **QBS**：問いから出発して書籍を探し、該当章を精読した上で再利用可能な Skill を生成・試走します。

[![karpathy-skills](https://img.shields.io/github/stars/LearnPrompt/andrej-karpathy-skills?style=flat&label=Karpathy%20Skills)](https://github.com/LearnPrompt/andrej-karpathy-skills)
[![laoyeye](https://img.shields.io/github/stars/LearnPrompt/laoyeye?style=flat&label=laoyeye)](https://github.com/LearnPrompt/laoyeye)
[![qbs](https://img.shields.io/github/stars/LearnPrompt/qbs?style=flat&label=QBS)](https://github.com/LearnPrompt/qbs)

---

### Skillrush Town · 注目 Skill 観測タウン

ClawHub Top100 を起点に、Claude Code 更新履歴や AA Index など公開ランキングを毎日スナップショット記録し、履歴比較レポートを GitHub Pages で公開する定点観測ワークフローです。

[![skillrush-town](https://img.shields.io/github/stars/LearnPrompt/skillrush-town?style=flat&label=Skillrush%20Town)](https://github.com/LearnPrompt/skillrush-town)
[![Town](https://img.shields.io/badge/town-online-brightgreen)](https://learnprompt.github.io/skillrush-town/)

---

### 職人ファミリー · 中国の工匠の名を冠した Skills 群

検証済みの実践メソッドを、それぞれ一芸を持つ Skill にまとめました：

- **Luban（魯班）**：自分用 Skill を配布・検証可能な公開資産へ磨き上げる
- **Afu（阿福）**：Obsidian の受信箱を整理し、週次アクションカードとカレンダーへつなぐ
- **Partner（搭子）**：Claude Code が設計とレビュー、Codex が実装と締めを担い Session Receipt で記録
- **Paoding（庖丁）**：API キー不要でクリエイターのヒット構成を分解し、コンテンツコーチ Skill 化
- **Cailun（蔡倫）**：会話の結論を数秒でオフライン共有できる単一 HTML シートに整形
- **Yugong（愚公 / Loop Engineering）**：手動の催促を検証付きの自律ループに置き換える
- **Irasutoya 配図**：記事の要点を伝わるリアクション図に変換

ヘビーユーザー向けに記憶・圧縮・検証・ルーティングをまとめた **CC Harness** も用意しています。

[![luban](https://img.shields.io/github/stars/LearnPrompt/luban-skill?style=flat&label=Luban)](https://github.com/LearnPrompt/luban-skill)
[![cc-harness](https://img.shields.io/github/stars/LearnPrompt/cc-harness-skills?style=flat&label=CC%20Harness)](https://github.com/LearnPrompt/cc-harness-skills)
[![afu](https://img.shields.io/github/stars/LearnPrompt/afu-llm-todo?style=flat&label=Afu)](https://github.com/LearnPrompt/afu-llm-todo)
[![partner](https://img.shields.io/github/stars/LearnPrompt/partner-skill?style=flat&label=Partner)](https://github.com/LearnPrompt/partner-skill)
[![paoding](https://img.shields.io/github/stars/LearnPrompt/paoding-skill?style=flat&label=Paoding)](https://github.com/LearnPrompt/paoding-skill)
[![cailun](https://img.shields.io/github/stars/LearnPrompt/cailun-skill?style=flat&label=Cailun)](https://github.com/LearnPrompt/cailun-skill)
[![yugong](https://img.shields.io/github/stars/LearnPrompt/loop-engineering?style=flat&label=Yugong%20Loop)](https://github.com/LearnPrompt/loop-engineering)
[![irasutoya](https://img.shields.io/github/stars/LearnPrompt/carl-irasutoya-illustrations?style=flat&label=Irasutoya)](https://github.com/LearnPrompt/carl-irasutoya-illustrations)

---

### ビジュアル・モーション・映像制作スイート

- **Carl Motion**：29 種のモーショングラフィックス表現（プロンプト・24 本のプレビュー・20 エンジン・品質ゲート付き）
- **Carl Design**：配色判断、ポスター修正、映像・アニメ演出、完成品レビュー、3D ローポリとリギング
- **Vibecoding Humanizer**：3D / SVG / HTML / UI の出力から量産感のある AI っぽさを抜く Skill
- **carl-video-cut**：トーク動画・資料・画面録画からコードレンダリング 1080p 動画を生成
- **Carl 3D PPT**：発表資料を完全オフラインの単一ファイル 3D HTML プレゼンに変換

[![carl-motion](https://img.shields.io/github/stars/LearnPrompt/carl-motion?style=flat&label=Carl%20Motion)](https://github.com/LearnPrompt/carl-motion)
[![carl-design](https://img.shields.io/github/stars/LearnPrompt/carl-design?style=flat&label=Carl%20Design)](https://github.com/LearnPrompt/carl-design)
[![vibecoding-humanizer](https://img.shields.io/github/stars/LearnPrompt/vibecoding-humanizer?style=flat&label=Vibecoding%20Humanizer)](https://github.com/LearnPrompt/vibecoding-humanizer)
[![carl-video-cut](https://img.shields.io/github/stars/LearnPrompt/carl-video-cut?style=flat&label=carl-video-cut)](https://github.com/LearnPrompt/carl-video-cut)
[![carl-3d-ppt](https://img.shields.io/github/stars/LearnPrompt/carl-3d-ppt?style=flat&label=Carl%203D%20PPT)](https://github.com/LearnPrompt/carl-3d-ppt)

---

### ワークベンチ小物 & Carl Skills 総索引

- **ワークベンチ小物**：長時間走る Agent の状態を音で知らせ Mac のスリープを防ぐ `bugu`、今の課題に合う読書箇所を勧める `carl-weread`、Feishu や Markdown を X Article 下書きへ変換する `x-article-publisher`。
- **Carl Skills**：日々の実戦から育った AI ワークフロー群の総合インデックス。

[![carl-skills](https://img.shields.io/github/stars/LearnPrompt/carl-skills?style=flat&label=Carl%20Skills)](https://github.com/LearnPrompt/carl-skills)
[![bugu](https://img.shields.io/github/stars/LearnPrompt/bugu?style=flat&label=bugu)](https://github.com/LearnPrompt/bugu)
[![weread](https://img.shields.io/github/stars/LearnPrompt/carl-weread?style=flat&label=carl-weread)](https://github.com/LearnPrompt/carl-weread)
[![x-article](https://img.shields.io/github/stars/LearnPrompt/x-article-publisher-skill?style=flat&label=x-article-publisher)](https://github.com/LearnPrompt/x-article-publisher-skill)

---

## 大切にしていること

**まず作って、それから方法論を語る。** ベンチマークだけでなく、記事執筆・コード改修・振り返り整理といった実務で通るかを基準にしています。

**初心者が次の一歩を踏み出せる教材にする。** 専門用語を覚えるより、一つの実例を自分の手で動かし切れる体験を優先します。

**検証済みワークフローを残す。** チャットは流れ記事は古びますが、検証されたワークフローは再利用・改善し、Agent に引き継げます。

---

## このリポジトリについて

GitHub アカウント `LearnPrompt` の Profile README であると同時に、オープンソース教材サイトの本番リポジトリです。

- **教材を読む**：[learnprompt.pro](https://www.learnprompt.pro)（旧版アーカイブは `legacy/v1` ブランチおよび `v1.learnprompt.pro` に保持）
- **ローカル起動・コントリビュート**：現行サイトのソースは `starlight/` にあります。手順は [starlight/README.md](./starlight/README.md) を参照してください。

---

## 連絡先

**WeChat 公式アカウント / 動画チャンネル**：「卡尔的AI沃茨」

<img src="starlight/public/images/wechat-qrcode.jpg" width="160" alt="WeChat QR コード">

**SNS**：[Bilibili](https://space.bilibili.com/1820008345) · [Xiaohongshu](https://xhslink.com/m/AUj3yYs85qi) · [X](https://x.com/aiwarts) · [Jike](https://okjk.co/mO7Cg4) · [YouTube](https://www.youtube.com/@aiwarts101) · [Instagram](https://www.instagram.com/carllee2077)

**フィードバック**：WeChat `aiwarts101` または GitHub [issue](https://github.com/LearnPrompt/LearnPrompt/issues) までどうぞ。

**お問い合わせ**：[carl@goodcase.ai](mailto:carl@goodcase.ai)

## Star History

[![Star History Chart](https://raw.githubusercontent.com/LearnPrompt/LearnPrompt/star-history/assets/star-history.svg)](https://star-history.com/#LearnPrompt/awesome-seedance&LearnPrompt/LearnPrompt&LearnPrompt/ai-news-radar&LearnPrompt/humanize-ppt&LearnPrompt/luban-skill&Date)

## Reference

本教材の制作にあたり、以下のドキュメントやプロジェクトを参考にしました。制作者の皆さまに感謝します：

1. [Learn Prompting](https://learnprompting.org/zh-Hans/)
2. [KKKKhazix/khazix-skills](https://github.com/KKKKhazix/khazix-skills)
3. [alchaincyf/alchaincyf](https://github.com/alchaincyf/alchaincyf)
4. [op7418/guizang-ppt-skill](https://github.com/op7418/guizang-ppt-skill)

import { countGuides } from "../lib/content-stats";

const paths = [
  {
    href: "/ai-coding/",
    zh: {
      title: "AI 编程入门",
      body: "先做一个小任务。一张任务卡、一份 diff、一次验收，够你跑完第一轮。",
      topic: "第一次交付",
    },
    en: {
      title: "AI Coding",
      body: "Turn an idea into a task, inspect the diff, run the checks, and complete one reusable delivery loop.",
      topic: "core workflow",
    },
  },
  {
    href: "/claude-code/",
    zh: {
      title: "Claude Code",
      body: "拿本地项目练手：先学会给规则，再处理长会话、Skills 和多 Agent。",
      topic: "本地项目",
    },
    en: {
      title: "Claude Code",
      body: "Work inside a real local project, then grow from project rules into Skills and multi-agent collaboration.",
      topic: "local projects",
    },
  },
  {
    href: "/codex/",
    zh: {
      title: "Codex",
      body: "工作要在哪里跑？先选 CLI、IDE、桌面或 Cloud，再谈权限和审查。",
      topic: "执行与审查",
    },
    en: {
      title: "Codex",
      body: "Choose where the work should run before deciding between CLI, IDE, desktop, and Cloud.",
      topic: "execution & review",
    },
  },
  {
    href: "/agent-engineering/",
    zh: {
      title: "Agent 工程",
      body: "Agent 总是跑偏，就沿着指令、约束、记忆、反馈和编排一层层查。",
      topic: "Harness",
    },
    en: {
      title: "Agent Engineering",
      body: "Debug unreliable agents through instructions, constraints, memory, feedback, and orchestration.",
      topic: "harness",
    },
  },
  {
    href: "/agent-skills/",
    zh: {
      title: "Agent Skills",
      body: "同一套流程做了三次，可以考虑写成 Skill。先把触发条件和验收补齐。",
      topic: "可复用流程",
    },
    en: {
      title: "Agent Skills",
      body: "Package a repeated workflow into a Skill with explicit triggers, inputs, steps, and verification.",
      topic: "reusable workflows",
    },
  },
  {
    href: "/loop-engineering/five-moves/",
    zh: {
      title: "Loop Engineering",
      body: "一次任务跑完后，留下状态、验收结果和下一步。下一轮才能接得上。",
      topic: "持续循环",
    },
    en: {
      title: "Loop Engineering",
      body: "Leave state, evidence, and the next action behind so the following session can continue cleanly.",
      topic: "continuous loop",
    },
  },
  {
    href: "/obsidian-ai/",
    zh: {
      title: "Obsidian AI",
      body: "目录怎么放、索引怎么写、项目怎么交接，都落到 Markdown 和 Git 里。",
      topic: "知识工作台",
    },
    en: {
      title: "Obsidian AI",
      body: "Use Markdown and Git to build a knowledge workbench an agent can read, maintain, and hand off.",
      topic: "knowledge workbench",
    },
  },
  {
    href: "/agent-frameworks/hermes-learning-loop/",
    zh: {
      title: "Hermes / OpenClaw",
      body: "长驻 Agent 会读写什么、消息怎么走、每月花多少，都需要一笔笔算清。",
      topic: "Agent 框架",
    },
    en: {
      title: "Hermes / OpenClaw",
      body: "Understand how persistent agents move messages, write memory, use Skills, and consume a budget.",
      topic: "agent frameworks",
    },
  },
];

export async function getLearningPaths(locale: "" | "en") {
  return Promise.all(paths.map(async (path) => {
    const directory = path.href.split("/")[1];
    return {
      ...path[locale || "zh"],
      href: locale ? `/${locale}${path.href}` : path.href,
      count: await countGuides(locale, directory),
    };
  }));
}

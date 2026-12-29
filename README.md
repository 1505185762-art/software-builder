# software-builder

**把一句软件需求变成能实际使用、能验证、能持续维护的成品。** 面向 Codex 等支持 Agent Skills 的 AI 编程助手；少问低价值问题、优先复用开源、按真实任务设计交互并从真实入口验收。

**A lightweight, testable software-building workflow for AI coding agents.** Product thinking, reuse, UX, implementation, end-to-end verification and maintenance — without unnecessary ceremonies.

[![MIT License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE) · [SKILL.md](SKILL.md) · [Reproducible example](examples/README.md)

## 60 秒上手 / Quick start

支持 [skills CLI](https://www.skills.sh/docs) 的环境（需兼容的 Node.js / Agent Skills 客户端），先查看 Skill，再在你的项目中按需安装：

```bash
npx skills add 1505185762-art/software-builder --skill software-builder
```

也可以手动将本仓库安装到客户端的 Skill 目录。安装后按客户端支持的方式调用，例如在 Codex：

```text
$software-builder 做一个本地笔记工具，支持添加、编辑、搜索、删除和重启恢复。
先复用已有方案，交付前自己从真实入口验收。
```

English example: `$software-builder Build a local note tool. Reuse existing components, verify create/edit/search/delete/persistence through its real entrypoint, and report what remains untested.`

## 工作流 / Workflow

```mermaid
flowchart LR
    A[真实需求与任务链] --> B[查现有方案和风险]
    B --> C{方向需确认?}
    C -->|是| D[轻量原型或一次澄清]
    C -->|否| E[实现完整功能切片]
    D --> E
    E --> F[真实入口与异常回归]
    F --> G[短交付和复盘]
```

| 常见问题 | Skill 怎么处理 |
| --- | --- |
| 功能一堆但工作流不顺 | 先明确输入→中间状态→最终成果；设计不按内部技术模块拆页面 |
| AI 又忘了改、删、撤销 | 建立适用的常规交互与可观察验收，不机械加按钮 |
| 测试通过但软件不好用 | 分离技术正确与用户体验；实走真实入口、保存、重启和错误恢复 |
| 反复改动浪费上下文 | 记录已确认的方向、关键决策和复现路径；小改只读相关引用 |

## 可重现示例 / Reproducible example

[从一句需求到可验收的本地笔记 CLI](examples/README.md)。这是公开的**独立教学示例**，提供真实 CLI 和验收脚本；不是私人项目，也不宣称已经测得 Token 节省率。

```bash
python -B examples/verify_notes.py
```

验收通过真实 CLI 运行：创建和持久化、修改/搜索、取消误删、明确删除、非法输入不破坏原数据。工作流本身仍由 AI 执行判断与代码实现；脚本用于展示可复查的交付证据。

**依赖：** 核心 Skill 是指令与按需参考，不要求新增模型或收费 API。可选 Node.js 用量审计 `node scripts/usage-audit.cjs --self-test`；示例使用 Python 3.10+。实际效果依客户端能力、任务和工具权限而异。

## 另一个 Skill

需要先从视频、图文和评论找成熟工具再决定开发路线？试试 [ai-tool-scout](https://github.com/1505185762-art/ai-tool-scout)。

有实际问题或复现实例，欢迎 [提交 Issue](https://github.com/1505185762-art/software-builder/issues/new)（请去掉个人数据和密钥）。觉得有帮助可以 Star，方便以后找到。

## Credit & License

原创轻量实践参考 [Matt Pocock 的工程 Skills](https://github.com/mattpocock/skills) 与 [pstack](https://github.com/cursor/plugins/tree/main/pstack)。不是上游的完整复制或官方产品，方法来源见 [method-routing](references/method-routing.md)。代码及本文档采用 [MIT](LICENSE)，外部引用各自遵循其许可证。

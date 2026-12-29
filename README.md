# software-builder

轻量化 AI 软件开发 Skill：面向桌面应用、Web、浏览器扩展和一般 GitHub 工程。把用户目标变成可验收的产品流程，减少反复修改，而不是生成更多流程文档。

**Lightweight software-building agent skill.** Plan from the real user journey, reuse suitable existing projects, verify the actual entrypoint, and preserve regression evidence.

## 使用方法 / Usage

使用支持 Agent Skills 的客户端，将本仓库根目录作为 `software-builder` Skill 安装到该客户端自己的技能目录。具体安装位置和调用方式以客户端文档为准。Codex 支持时可输入：

```text
$software-builder 做一个本地资料整理工具，优先复用现有方案，真实入口验收。
```

其他 AI 可读取 SKILL.md 与按需引用的文件；不保证任意聊天产品都能运行本地脚本。核心是文档指令，不要求额外依赖、账号或付费 API。

## 工作流

目标与复用 → 必要时轻量原型 → 完整纵向切片 → 真实用户入口与异常回归 → 简短交付与复盘。

- 常规 CRUD、基础 UI、状态持久化和异常恢复。
- 避免重复入口，围绕真实用户任务而不是内部模块组织软件。
- 能独立验证的测试不要让用户替 AI 验收；复杂质量与未测项明说。
- 含 AI 时按实际可用的默认渠道与可配置提供商设计，不暴露密钥。
- 可选本地 Token 用量审计：`node scripts/usage-audit.cjs --self-test`；真实日志仅限用户授权的单个对话，不上传，不按不同项目虚构节省率。

## 参考与许可

原创轻量实践参考 [Matt Pocock 的工程 Skills](https://github.com/mattpocock/skills) 和 [pstack](https://github.com/cursor/plugins/tree/main/pstack)；不是上游的完整复制、官方产品或安装包。详见 references/method-routing.md。代码及本文档采用 MIT，外部引用各自遵循其许可证。

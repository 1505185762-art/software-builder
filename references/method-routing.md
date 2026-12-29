# Matt + pstack 适配版：按症状选方法，不堆 Skills
以下是基于两套公开方法的原创轻量改写，不是两套插件的安装或自动原样调用。若同名上游 Skill 已经可用、用户点名授权且适合，才按该客户端规范调用；否则执行此处的方法即可。

## 关键组合（默认适用于新产品/大改版）
| 方法与官方入口 | 在本工作流中的用法 | 可解决的典型问题 |
| --- | --- | --- |
| [reframe（pstack）](https://github.com/cursor/plugins/blob/main/pstack/skills/reframe/SKILL.md) | 用户描述不清、不会判断好软件时，先从原话、已有软件和实际材料提出最多 2–3 种不同产品定位；给出能改变开发方向的 2–4 个概念，用白话解释和可查的同类方案，推荐最贴合的一种。不是给用户 12 个术语背诵。 | 例如素材管理器与完整剪辑器的产品目标不同；先核对素材复用和编辑的实际顺序。 |
| [sharpen（pstack）](https://github.com/cursor/plugins/blob/main/pstack/skills/sharpen/SKILL.md) | AI 补充专业人员会先检查的真实输入、方法、可行性风险和独立验收方式。深化目标而不扩张范围。用实验选技术路线，不能实验决定的品味和取舍交给用户。 | 例如语音工具先用代表性授权样本评估语音品质、编码与取消处理，而不是先装大量模型。 |
| [grill-with-docs / grilling（Matt）](https://github.com/mattpocock/skills/blob/main/skills/engineering/grill-with-docs/SKILL.md) | 新产品用轻量访谈；已有软件优先读源代码/已确认文档再问。此处默认每轮 1–3 个真正影响结果的选择，附建议；用户不必决定架构实现细节。将歧义的用户词语、决策理由、验收和不做项写进一份已有项目记忆。 | 例如学习工具的“练习完成”“原题/自拟”“知识点/章节”“进度”先定义清楚，避免重复题库和状态冲突。 |
| [prototype（Matt）](https://github.com/mattpocock/skills/blob/main/skills/engineering/README.md) | 做隔离的小样回答一个关键设计问题；让非开发用户点真实操作流程、看代表性数据，结论写入正式设计，不将假 UI 当成品。UI 以用户已确认的视觉偏好或项目现有设计为起点、必要时比较两种不同方向。 | 避免完整开发后才调整导航、公式显示与视觉密度；小样技术成本更低。 |
| [create-verification-skill（pstack）](https://github.com/cursor/plugins/blob/main/pstack/skills/create-verification-skill/SKILL.md) | **优先级最高的工程后半段**：对会长期迭代的应用构建项目自己的可执行验证入口，先从已有测试工具出发。写清实际启动、可用状态检查、稳定操作方式、可见证据和清理；映射最重要的 3–5 个用户功能与相应可观察结果。交付前实际跑通至少一个映射；验证不了就标未验证。每次按变更只跑有关场景，关键版本再扩大。 | 防止 AI 替用户直接做一次任务、却没证明交付的产品能用；防止进度丢失、读取不全、空按钮与配置回归。 |
| [to-spec / to-tickets / implement / tdd / code-review（Matt）](https://github.com/mattpocock/skills/blob/main/skills/engineering/README.md) | 把经确认的方案压成一份最小规格、可核验纵向切片。重用已有测试，易错逻辑先构造失败再修；最后差异审查。小改动跳过正式票据和完整规格文档，大项目按需引入。外部 issue/PR 需授权。 | 防止功能零碎、没验收就改下一个、引入旧功能回归。 |

## 条件触发而非每次运行
- [in-your-own-words（pstack）](https://github.com/cursor/plugins/blob/main/pstack/skills/in-your-own-words/SKILL.md)：意图不清先一句复述确认，可与 reframe 同一轮完成；无需独立聊天或仪式。
- [diagnosing-bugs（Matt）](https://github.com/mattpocock/skills/blob/main/skills/engineering/README.md)：已知 bug 走复现→最小样例→因果验证→修复→回归。若可重复、应写回归，即使外部系统受限也不要用模拟成功冒充实际验收。
- [improve-codebase-architecture（Matt）](https://github.com/mattpocock/skills/blob/main/docs/engineering/improve-codebase-architecture.md)：连续两轮无效修复、同一行为分散多处、需兼容多个宿主/供应方时触发。读变更热点和真实调用，识别职责/接口导致的重复修改，比较局部替换与保留现状；先建议、隔离实验，不自动全盘重构。例如多适配器职责重复或同一数据存在多个不一致入口。
- [maintain-verification-skill（pstack）](https://github.com/cursor/plugins/blob/main/pstack/skills/maintain-verification-skill/SKILL.md)：产品真实入口改变、旧测试/功能图失效时检查。区分测试文档过时和真实回归，不能通过放弱断言让失败变“通过”。
- [retro / handoff（Matt）](https://github.com/mattpocock/skills/blob/main/README.md) 与 [reflect（pstack）](https://github.com/cursor/plugins/blob/main/pstack/skills/reflect/SKILL.md)：返工后只保存将影响以后操作的稳定事实；优先把复现方式写成可执行检查，不抄对话和长日志。跨会话时读短记录再继续。

## 低额度默认选择
- 新软件：reframe（仅定位模糊时） + sharpen（风险/验证） + grill-with-docs（只剩需要人决策时） → prototype（视觉或行为不确定时） → 短 spec/切片 → 项目 verify + 定向回归 → 简短 retro。
- 已有产品：不重复问已知需求；从实际运行基线、旧设计和测试着手；大改版才 reframe 或 prototype。
- 小 bug：diagnosing-bugs + 项目验证 + 回归，直接完成。没有 UI 的 CLI 不做 UI 原型。
- 不默认全量安装两套技能、不用 pstack 多模型 review panel、全仓审查、正式验证建模、源码重构、建一堆 GitHub issue。只有具体风险和收益明确时再引入，避免为了“用了 Skill”增加成本。
- **验收仍不能删掉**：省 Token 优先砍重复上下文、空泛方案、无关功能和重复审查，不砍用户实际会用的入口验证。

## 可直接发给工程 Agent 的短任务契约
「使用 software-builder。先复述我真正要解决的任务，指出会导致返工的技术与产品风险；对不确定技术做最小测试，直接复用可靠方案。只问需要我拍板的决定。大改版先给我一个可交互样板。正式实现后从实际用户入口验证必需功能和失败恢复；保留可复用的验证命令与项目记忆。不要用绕过产品的操作、单纯编译通过或模拟 UI 冒充成品。」

# 把自然语言转化为可开发的专业需求

这是 Reframe（专业命名）、Sharpen（补齐应考虑的问题）与 Grill-with-docs（澄清含糊术语、记录决策）的轻量组合。仅在复杂、模糊或需要跨领域判断时读本页；简单任务直接用常识完成，不把术语列表输出给用户。

## 默认转换
1. **保留原意**：用户原话对应谁、什么对象、做什么、获得什么结果。确认同一个词是否指不同实体或行为（如“删除”指从列表移除、归档还是永久删除原文件）。
2. **专业化**：挑选对方案真正有影响的术语（通常 1–3 个，中英结合），用白话解释它如何改变设计，写成可操作的规格与验收条件。概念只是工具，不拿架构名词代替用户结果。没有适合术语也不强造。
3. **补齐隐含需求**：从完整用户旅程、常规数据操作、关键状态、失败恢复、数据持久化、安全、后续维护等检视明显缺漏。优先增加必需的完整性，不把可选增强当用户已同意的新功能；容易决定的合理默认自己选，只有产品取舍及高风险才问。
4. **落到工程**：用已有代码、规范、成熟产品或小实验判断方法；将上述要求写进同一个简短规格／现有项目记录，在真实入口检查。呈现给非开发用户时保留简单的自然语言，关键术语附一句含义。

## 按场景取知识（只用相关项）
| 场景 | 常用专业词及为什么 |
| --- | --- |
| 需求与产品 | User story（场景和价值）、Acceptance criteria（能观察到的完成标准）、User journey（从开始到结束的行为）、Happy/unhappy path（成功与失败路径）、Scope/MVP（功能边界与最小可用成品）。不要只有功能名没有完成标准。 |
| 交互与视觉 | CRUD（增查改删）、Information architecture（信息分类与导航）、Progressive disclosure（进阶操作逐层展开）、Design system/tokens（视觉和组件一致性）、Affordance（让用户看得出如何操作）、Feedback/empty/error/loading states（状态反馈）、Accessibility（键盘焦点、文字可读性、辅助技术）。先定义状态与实际动作，再画界面。 |
| 数据 | Data model（实体/关系）、Single source of truth（同一事实唯一维护处）、Stable identifier（稳定 ID）、Persistence（重启仍保留）、Schema migration（升级兼容旧数据）、Idempotency（重复执行不会意外重复创建）、Soft delete（可恢复删除）与 Referential integrity（关联不残缺）。权限、归档、删除原文件是具体产品决策，不擅自扩大。 |
| 架构 | Separation of concerns（不同职责分开）、Module boundary（接口边界）、Adapter（平台差异隔离）、API contract（输入输出/错误定义）、State machine（可控状态转移）。有复杂依赖或反复问题时采用清晰接口；简单工具不必过度分层或引入微服务。 |
| 任务与可靠性 | Cancellation（终止任务及清理）、Timeout/retry（超时、有限重试）、Checkpoint/resume（保存进度、恢复）、Concurrency（同时执行的冲突）、Atomic write/transaction（避免部分写入状态损坏）。先验证重试不会造成重复或危险副作用。 |
| 验证与交付 | Smoke test（最短启动/关键路径）、Regression test（修复后不再复发）、End-to-end test（实际用户入口完整闭环）、Fixture（可重复、合成测试材料）、Performance baseline（同条件比较速度/资源）、Reproducible build（可重复构建）、Migration/rollback（可靠升级与回退）。单测、模拟与真实成品验收分开。 |

## 转换示例（术语不是固定模板）
- 「笔记加进去之后想改或删除」→ CRUD + 持久化 + 删除语义。验收：用户在真实列表新建测试笔记、编辑保存、取消未提交修改、重开确认，再删除指定笔记；若可恢复则验证恢复；保留原始材料与其他条目。
- 「我反复打开就从头开始了」→ checkpoint/resume + stable IDs + 单一进度源。验收：完成几项、正常退出、重启进入同一任务，能接着原位置且不重复计入已完成；测试升级时旧记录保留。
- 「任务做错了可以重做，正在进行可以停止」→ 状态机 + cancel/retry + 幂等/临时产物清理。验收：取消测试任务不会留下假成功或破坏输入，失败后重试不复制已完成结果；无法安全恢复则明示。
- 「想把不同平台功能整合成一个简单界面」→ 共用 UI + adapter + 能力矩阵。验收：确认用户授权测试环境中不同实现是否确能支持相同核心行为，遇平台限制明确停止；未验证的功能不能伪装已支持。
- 「页面不好看，按钮太多」→ visual hierarchy + progressive disclosure + 一致设计系统。保留已批准动作，提升主操作明显程度，次要操作合入合适菜单；用代表截图和真实可点击状态检查，不靠删功能做简洁。

来源：参考 [Reframe](https://github.com/cursor/plugins/blob/main/pstack/skills/reframe/SKILL.md)、[Sharpen](https://github.com/cursor/plugins/blob/main/pstack/skills/sharpen/SKILL.md)、[Grill-with-docs](https://github.com/mattpocock/skills/blob/main/skills/engineering/grill-with-docs/SKILL.md) 的独立轻量改写；没有要求安装上述插件。

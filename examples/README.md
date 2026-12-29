# 示例：从一句需求到可验收的本地笔记 CLI

**独立、可运行的教学示例**。不包含真实个人笔记、实际用户项目或 AI 聊天记录；不是对复杂应用的通用效果保证。

用户只需要说：「我想要一个本地笔记工具，可以添加、编辑、找回和删除笔记，退出后还在。」

| 工作流阶段 | 最小决策与产物 |
| --- | --- |
| 目标和边界 | 记录 CRUD、重启保存、搜索；小型 CLI，暂不做 UI、云同步或 AI API |
| 复用 | Python 3.10+ 标准库，JSON 本地存储；不安装依赖、不造大型框架 |
| 实现 | [notes.py](notes.py)：新增、列出/搜索、编辑、带明确确认的删除、可恢复写入 |
| 实际验收 | [verify_notes.py](verify_notes.py)：每次通过新的命令行进程操作真实文件，而非直接调用内部函数 |
| 交付边界 | 测试仅覆盖代表功能；真实并发写入、损坏文件修复和图形界面不是这个最小工具的目标 |

在仓库根目录运行：

```bash
python -B examples/verify_notes.py
```

本示例的实际运行结果：

```text
PASS 1: create and read in fresh processes
PASS 2: edit, persist, and search
PASS 3: unconfirmed deletion preserves data
PASS 4: invalid input and unknown ID do not corrupt data
PASS 5: confirmed deletion retains unrelated records
5/5 representative CLI checks passed
```

注意：这个示例主要说明如何定义边界与实际验收，并非声明 Skill 必然省下某比例 Token。用真实同范围样本比较返工和用量，才有意义。

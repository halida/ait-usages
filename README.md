# AIT 实战用法合集

收集 AIT 的高效用法，整理成可直接阅读学习的单页 HTML，已发布到 GitHub Pages：
https://blog.linjunhalida.com/ait-usages/

## 内容

共 24 个用法：

- 01–04：用户日常实测的用法（计划任务自关、分支、双 Agent 互审、定时续跑）
- 05–24：AI 根据 AIT 已有能力补充的 20 个用法点子（worktree 隔离、PR 审查、只读调研、规划模式、多模型对比、并行子任务、角色档案、记事本、ait.json 脚本、后台终端、浏览器验收、主题简报、定时清理、心跳盯进度、额度接力、每日复盘、手机远程、跨主机派活、聊天 Bot、分享工作区）

## 修改方式

用法数据在 `usages.json`，页面模板在 `build.mjs`。改完后重新生成：

```bash
node build.mjs
```

生成的 `index.html` 无外部依赖，可直接用浏览器打开或分享。

## 发布

```bash
git add -A
git commit -m "docs: update usages"
git push
```

推送到 `main` 后 GitHub Pages 会自动重新发布。

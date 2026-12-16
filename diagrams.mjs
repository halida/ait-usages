// 每种用法一张直观流程图（纯 HTML/CSS，无外部依赖）

const n = (title, sub = "", cls = "") =>
  `<div class="dnode ${cls}"><b>${title}</b>${sub ? `<span>${sub}</span>` : ""}</div>`;
const ar = (label = "") => `<div class="darrow">${label ? `<span>${label}</span>` : ""}</div>`;
const gate = (text) => `<div class="dgate">${text}</div>`;
const note = (text) => `<div class="dnote">${text}</div>`;
const chips = (items) => `<div class="dchips">${items.map((i) => `<span class="dchip">${i}</span>`).join("")}</div>`;
const fork = (left, right) =>
  `<div class="dgrid g2"><div class="dpath">${left}</div><div class="dpath">${right}</div></div>`;
const cols = (items, cls = "g2") => `<div class="dgrid ${cls}">${items.join("")}</div>`;
const loop = (tag, inner) => `<div class="dloop"><span class="dloop-tag">${tag}</span>${inner}</div>`;
const boundary = (tag, inner) => `<div class="dboundary"><span class="dboundary-tag">${tag}</span>${inner}</div>`;
const lane = (label, inner) => `<div class="dlane"><span class="dlane-label">${label}</span>${inner}</div>`;
const host = (tag, inner) => `<div class="dhost"><div class="dhost-tag">${tag}</div>${inner}</div>`;

export const diagrams = {
  u1: `<div class="diagram">
    ${n("创建计划", "每天 09:00 自动巡检", "accent")}
    ${ar()}
    ${n("执行检查", "家庭网络状态")}
    ${ar()}
    ${gate("有异常吗？")}
    ${fork(
      `<div class="dpath-label good">正常</div>${n("✓ 计划自动结束", "不通知、不打扰", "good")}`,
      `<div class="dpath-label bad">异常</div>${n("! 保留任务", "通知你确认 / 处理", "warn")}`,
    )}
  </div>`,

  u2: `<div class="diagram">
    ${n("当前讨论", "上下文太长 / 方案已满意", "accent")}
    ${ar("用分支，不是从零重开")}
    ${fork(
      n("新 Agent", "继承背景与结论 → 继续干活", "accent"),
      n("原讨论保留", "随时可以回看", "ghost"),
    )}
    ${note("新会话更轻、更专注，也可以顺便换更强的模型")}
  </div>`,

  u3: `<div class="diagram">
    ${loop(
      "循环审核",
      `<div class="drow">
        ${n("执行 Agent", "做事 / 出方案", "accent")}
        <div class="darrow h"></div>
        ${n("审核 Agent", "读方案 · 提意见")}
      </div>
      ${note("↺ 不通过：退回修改，再审核，直到通过")}`,
    )}
    ${ar()}
    ${gate("审核通过？")}
    ${ar("通过")}
    ${n("✓ 才进入下一步", "执行与审核职责分开", "good")}
  </div>`,

  u4: `<div class="diagram">
    <div class="dtimeline">
      <div class="dtl-node">${n("当前 Agent", "暂停，等明天", "accent")}</div>
      <div class="dtl-line"><span>创建一次性计划</span></div>
      <div class="dtl-node">${n("等待到 09:00", "不用你记着", "ghost")}</div>
      <div class="dtl-line"><span>到点自动唤醒</span></div>
      <div class="dtl-node">${n("同一个 Agent", "带原上下文继续", "good")}</div>
    </div>
    ${note("计划到点回到原 Agent 的上下文，不用从头交代")}
  </div>`,

  u5: `<div class="diagram">
    ${n("main 当前目录", "不受影响", "ghost")}
    ${ar("拉一个独立工作区")}
    ${posts("worktree")}
    ${note("合并前先看 diff，满意后再合并并归档 worktree")}
  </div>`,

  u6: `<div class="diagram">
    ${n("先规划根因和修改方案", "写入工作区记事本", "accent")}
    ${ar()}
    ${loop(
      "自动循环 · 最多 5 轮",
      `<div class="drow">
        ${n("修改代码", "worktree")}
        <div class="darrow h"></div>
        ${n("运行测试 + lint")}
        <div class="darrow h"></div>
        ${gate("全绿？")}
      </div>
      ${note("↺ 失败：按报错继续修")}`,
    )}
    ${ar()}
    ${fork(
      n("✓ 交 diff + 测试证据", "全部通过", "good"),
      n("! 停下报告卡点", "5 轮仍失败，不硬改", "warn"),
    )}
  </div>`,

  u7: `<div class="diagram">
    ${boundary(
      "只读工作区 · 机制上禁止写文件",
      `<div class="drow">
        ${n("代码 / 文档", "原目录文件")}
        <div class="darrow h"></div>
        ${n("Agent 阅读分析", "搜索 · 查调用链", "accent")}
        <div class="darrow h"></div>
        ${n("输出报告", "结论 + 证据", "good")}
      </div>`,
    )}
    ${note("全程不改任何文件：调研、审查、排障都能放心用")}
  </div>`,

  u8: `<div class="diagram">
    ${n("① 实现 Agent", "worktree 开发 + 自测", "accent")}
    ${ar()}
    ${loop(
      "质量门禁 · 最多 3 轮",
      `${n("② 只读审查 Agent", "只看 diff 和测试结果挑问题")}
      ${note("↺ 不通过：把具体意见发回实现 Agent 重做")}`,
    )}
    ${ar("审查通过")}
    ${n("③ 验证 Agent", "干净环境跑集成 + 回归")}
    ${ar()}
    ${n("✓ 全部通过才汇总", "任一阶段连续两轮不过 → 停下报告", "good")}
  </div>`,

  u9: `<div class="diagram">
    ${n("同一个需求", "同任务描述 + 同验证标准", "accent")}
    ${ar("并行开 3 个 worktree")}
    <div class="dlanes">
      ${lane("模型 A", n("worktree 1", "独立实现 + 自测"))}
      ${lane("模型 B", n("worktree 2", "独立实现 + 自测"))}
      ${lane("模型 C", n("worktree 3", "独立实现 + 自测"))}
    </div>
    ${ar("同一套测试")}
    ${n("对比表：测试是否全绿 · 改动范围 · 风险 · 思路")}
    ${ar()}
    ${n("你确认后合并 1 个", "其余 worktree 保留 / 归档", "good")}
  </div>`,

  u10: `<div class="diagram">
    <div class="drow">
      ${n("02:00 定时触发", "夜间批处理", "accent")}
      <div class="darrow h"></div>
      ${n("扫描可维护项", "依赖补丁 · lint · 死链")}
    </div>
    ${ar("每类单独开 worktree")}
    ${cols(
      [
        n("✓ 测试全绿", "保留批次 + 分支", "good"),
        n("✗ 测试失败", "放弃该批 + 记录原因", "warn"),
      ],
    )}
    ${ar()}
    ${fork(
      n("汇总清单和分支名", "等你审核，不自动合并"),
      n("没有可做项", "静默结束，不通知", "ghost"),
    )}
  </div>`,

  u11: `<div class="diagram">
    ${n("每 2 小时巡检", "开放 PR 的 CI 状态", "accent")}
    ${ar()}
    ${gate("有失败的 PR？")}
    ${fork(
      n("✓ 全部正常", "本次不通知", "good"),
      n("读失败日志分类", "抖动 / 不稳定 / 代码问题", "warn"),
    )}
    ${ar("需要修复")}
    ${loop(
      "最多自动修复 2 次",
      `<div class="drow">
        ${n("worktree 修复", "推送修复提交")}
        <div class="darrow h"></div>
        ${n("触发 CI 并跟踪结果")}
      </div>`,
    )}
    ${ar()}
    ${fork(
      n("✓ 绿灯", "继续监控", "good"),
      n("! 仍失败：通知你", "附日志摘要、已尝试方案", "warn"),
    )}
  </div>`,

  u12: `<div class="diagram">
    ${boundary(
      "只读边界 · 禁止写操作 / 重启 / 打印密钥",
      `${cols(
        [
          n("日志", "", "ghost"),
          n("指标", "", "ghost"),
          n("最近部署记录", "", "ghost"),
        ],
        "g3",
      )}
      ${ar("只读收集")}
      ${n("只读诊断 Agent", "串时间线 · 关联最近变更", "accent")}`,
    )}
    ${ar("输出报告，不执行处置")}
    ${cols(
      [
        n("时间线 + 证据链", "", "good"),
        n("根因 + 2-3 个待验证假设", "", "good"),
        n("待确认处置建议", "由你决定是否执行", "warn"),
      ],
      "g3",
    )}
  </div>`,

  u13: `<div class="diagram">
    ${n("每次接手先读记事本和 doc/", "长期项目管家", "accent")}
    ${ar()}
    ${loop(
      "持续沉淀",
      `<div class="drow">
        ${n("回顾会话 + git 提交", "最近一周")}
        <div class="darrow h"></div>
        ${n("提炼决策 / 踩坑 / 约定")}
        <div class="darrow h"></div>
        ${n("对照代码核实", "只留仍成立的现状")}
      </div>`,
    )}
    ${ar()}
    ${n("更新文档 · 待办 · 风险清单")}
    ${ar()}
    ${n("给你看 diff", "确认后才合并", "good")}
  </div>`,

  u14: `<div class="diagram">
    ${n("一批依赖更新清单", "几十个包", "accent")}
    ${ar()}
    ${n("按主版本和依赖拆分小批", "每批最多 3 个包 · 独立 worktree")}
    ${ar("每批单独测试 + 构建")}
    ${cols([
      n("✓ 通过", "保留 + 记录测试证据", "good"),
      n("✗ 失败", "回滚该批 + 记录原因", "warn"),
    ])}
    ${ar()}
    ${n("汇总结果", "可合并批次 · 失败原因 · 建议人工处理项")}
  </div>`,

  u15: `<div class="diagram">
    ${loop(
      "端到端验收闭环",
      `<div class="drow">
        ${n("worktree 改代码", "", "accent")}
        <div class="darrow h"></div>
        ${n("后台起服务", "本地端口")}
        <div class="darrow h"></div>
        ${n("内置浏览器验证", "首页 / 登录 / 主流程 / 移动端")}
      </div>
      ${note("↺ 有控制台报错或页面问题：修复后重新验证")}`,
    )}
    ${ar("全部通过")}
    ${n("✓ 交截图 + 控制台结果 + 改动摘要", "顺手停掉本地服务", "good")}
  </div>`,

  u16: `<div class="diagram">
    ${n("调研主题", "", "accent")}
    ${ar("开 3 个子 Agent 分工")}
    ${cols(
      [
        n("官方资料", "", "ghost"),
        n("社区实践", "", "ghost"),
        n("反例与局限", "", "ghost"),
      ],
      "g3",
    )}
    ${ar("汇总初稿")}
    ${loop(
      "核查门禁 · 最多 3 轮",
      `${n("事实核查 Agent", "逐条查引用真实性 · 过时信息 · 证据是否匹配")}
      ${note("↺ 发现高风险错误：退回修改")}`,
    )}
    ${ar()}
    ${n("最终报告", "带链接引用 + 单列「争议与证据」", "good")}
  </div>`,

  u17: `<div class="diagram">
    ${n("本次发布", "逐项给结论和证据", "accent")}
    ${ar()}
    <div class="dchips">
      ${["变更汇总", "迁移可回滚", "配置齐全", "无密钥泄露", "回滚步骤", "受影响测试"]
        .map((x) => `<span class="dchip">${x}</span>`)
        .join("")}
    </div>
    ${ar()}
    ${gate("有阻断项？")}
    ${fork(
      n("! 停下列阻断清单", "等你确认，不带过", "warn"),
      n("✓ 输出「可发布」结论", "附发布说明草稿", "good"),
    )}
  </div>`,

  u18: `<div class="diagram">
    ${n("拆解任务", "每个子任务标难度 + 验证方式", "accent")}
    ${ar("按难度分流")}
    <div class="dlanes">
      ${lane("低难度", n("便宜快速的子 Agent", "边界清晰 · 并行做"))}
      ${lane("中难度", n("普通模型", "常规实现"))}
      ${lane("高难度", n("强模型 + 高思考", "关键设计 / 最终审查"))}
    </div>
    ${ar()}
    ${n("主 Agent 复核所有产出", "不直接拼接便宜模型结果")}
    ${ar()}
    ${fork(
      n("继续推进", "记录各阶段模型和耗时", "good"),
      n("! 连续失败 2 次", "停下汇报，不再扩张", "warn"),
    )}
  </div>`,

  u19: `<div class="diagram">
    <div class="drow">
      ${n("定时巡检多源", "xxx / yyy / zzz", "accent")}
      <div class="darrow h"></div>
      ${n("过滤噪音", "同一异常连续 2 次才升级")}
    </div>
    ${ar("按级别处理")}
    <div class="dlanes">
      ${lane("提示级", n("只在日报里列出"))}
      ${lane("严重级", n("立刻通知 + 证据", "23–07 也通知", "warn"))}
      ${lane("夜间", n("23:00–07:00 静默", "除严重级"))}
    </div>
    ${ar()}
    ${n("✓ 恢复后发恢复说明", "定期建议降频或结束计划", "good")}
  </div>`,

  u20: `<div class="diagram">
    <div class="drow">
      ${n("每周五汇总", "已归档会话 + git 提交", "accent")}
      <div class="darrow h"></div>
      ${n("筛选重复问题", "重要决策 · 有效排障法")}
    </div>
    ${ar()}
    ${n("对照代码核实", "丢弃过时 / 仅当时有效的内容")}
    ${ar()}
    ${n("worktree 里写文档 / ADR", "按主题归位并更新索引")}
    ${ar()}
    ${n("交候选清单和 diff", "待你审核，不自动合并", "good")}
  </div>`,

  u21: `<div class="diagram">
    ${host(
      "本机 · 主 Agent",
      `${n("拆解任务 + 准备输入文件", "", "accent")}`,
    )}
    ${ar("派发子任务：参数、输出格式、验收标准")}
    ${host(
      "远程主机 amd",
      `${n("在那边开 Agent 执行", "GPU / 大量编译")}`,
    )}
    ${ar("取回结果 · 本机验证")}
    ${host(
      "回到本机",
      `${n("本机验证结果", "符合标准 → 汇总", "good")}
      ${note("↺ 不符合标准：说明差异，远程重试（≤2 次）")}
      ${note("! 远程离线或失败：停下告诉你卡在哪一步")}`,
    )}
  </div>`,

  u22: `<div class="diagram">
    ${n("长任务在后台跑", "普通进度、小失败都静默处理", "accent")}
    ${ar("只在关键节点推送手机")}
    ${cols(
      [
        n("需要审批", "附带推荐默认值"),
        n("连续失败 / 偏离计划", "带状态和证据"),
        n("全部完成", "发简短总结"),
      ],
      "g3",
    )}
    ${ar()}
    ${n("手机远程确认", "审批后继续执行")}
    ${ar()}
    ${n("✓ 总结：做了什么 · 验证结果 · 遗留风险", "", "good")}
  </div>`,

  u23: `<div class="diagram">
    ${n("读 issue 列表", "生成依赖任务图", "accent")}
    ${ar("先给你确认任务图")}
    <div class="dlanes">
      ${lane("可并行", `<div class="dgrid g3">${n("任务 A", "worktree 1", "good")}${n("任务 B", "worktree 2", "good")}${n("任务 C", "远程主机", "good")}</div>`)}
      ${lane("有依赖", `<div class="dgrid g2">${n("任务 D", "等 A 完成 → 解锁")}${n("任务 E", "等 B + C → 解锁")}</div>`)}
    </div>
    ${ar()}
    ${n("汇总结果和阻塞项", "不自动合并，等你审", "good")}
  </div>`,

  u24: `<div class="diagram">
    ${n("发布完成", "开启 30 分钟观察期", "accent")}
    ${ar("每 5 分钟对比发布前基线")}
    <div class="dtimeline compact">
      <div class="dtl-node">${n("0–10 分钟", "状态码 · 错误率 · 延迟")}</div>
      <div class="dtl-line"><span>继续观察</span></div>
      <div class="dtl-node">${n("10–20 分钟", "关键接口 · 核心日志")}</div>
      <div class="dtl-line"><span>继续观察</span></div>
      <div class="dtl-node">${n("20–30 分钟", "与基线对比", "good")}</div>
    </div>
    ${ar("按结果分流")}
    ${fork(
      n("✓ 正常：到期自动收工", "给一句通过结论", "good"),
      n("! 异常：立即通知你", "附对比/日志/部署信息，不自动回滚", "warn"),
    )}
  </div>`,
};

// 独立 worktree 小图：把工作区隔离画出来
function posts() {
  return `
    <div class="dgrid g2">
      <div class="dpath-label">隔离副本</div>
      <div class="dpath-label">原目录保持原样</div>
      ${n("worktree 分区", "Agent 在这里修改 + 跑测试", "accent")}
      ${n("main 保持干净", "不改动、不影响当前开发", "ghost")}
    </div>`;
}

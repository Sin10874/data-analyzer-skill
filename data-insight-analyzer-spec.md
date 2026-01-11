# Data Insight Analyzer - 项目规格说明书

## 项目概述

### 项目名称
Data Insight Analyzer（数据洞察分析器）

### 项目目标
构建一个智能数据分析系统，能够：
1. 接收并处理多种格式的数据文件（Excel、PDF、Word、TXT、CSV）
2. 通过交互式对话了解用户的分析侧重点
3. 基于分析原则库自动提取核心数据结论
4. 生成专业的数据可视化图表
5. 将分析结果呈现在设计精美的前端页面上
6. 支持一键导出 PDF 报告

### 核心价值
- **多源数据融合**：将同一主题的多份文件进行交叉分析
- **原则驱动分析**：基于通用分析框架和自定义原则，确保分析质量
- **自动化可视化**：根据数据特征自动选择最佳图表类型
- **专业设计输出**：通过 frontend-design skill 确保视觉呈现专业美观

---

## 技术架构

### 项目结构

```
yt-insight/
├── .claude/
│   ├── commands/
│   │   ├── yt-insight.md                    # 已有
│   │   └── analyze-data.md                  # 新建：数据分析快捷入口
│   │
│   └── skills/
│       ├── analyze-content/                 # 已有
│       ├── canvas-design/                   # 已安装
│       ├── data-insight-orchestrator/       # 新建：主控协调 skill
│       │   ├── SKILL.md
│       │   └── scripts/
│       │       ├── file_processor.py        # 文件处理器
│       │       ├── chart_generator.py       # 图表生成器
│       │       └── report_builder.py        # 报告构建器
│       ├── data-analysis-principles/        # 新建：分析原则库
│       │   ├── SKILL.md
│       │   └── references/
│       │       ├── general-frameworks.md    # 通用分析框架
│       │       ├── data-interpretation.md   # 数据解读原则
│       │       ├── visualization-rules.md   # 可视化选择规则
│       │       └── personal-methodology.md  # 个人方法论（待补充）
│       └── frontend-design/                 # 需安装
│
├── CLAUDE.md                                # 项目说明文件
├── src/                                     # 前端源码
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── InsightCard.jsx                  # 结论卡片组件
│   │   ├── ChartContainer.jsx               # 图表容器组件
│   │   ├── DataSourceBadge.jsx              # 数据来源标签
│   │   └── ExportButton.jsx                 # PDF 导出按钮
│   ├── pages/
│   │   └── Report.jsx                       # 报告主页面
│   ├── styles/
│   │   └── report.css
│   ├── utils/
│   │   ├── pdfExporter.js                   # PDF 导出工具
│   │   └── chartConfig.js                   # 图表配置
│   ├── App.jsx
│   └── main.jsx
├── outputs/                                 # 生成的报告和图表
│   ├── charts/                              # 图表文件
│   └── reports/                             # PDF 报告
├── uploads/                                 # 用户上传的文件
├── package.json
├── vite.config.js
└── tailwind.config.js
```

### 技术栈

| 层级 | 技术选型 | 说明 |
|-----|---------|------|
| 前端框架 | React 18 | 组件化开发 |
| 样式方案 | Tailwind CSS | 原子化 CSS，快速构建 |
| 图表库 | Recharts | React 生态，交互性好 |
| 构建工具 | Vite | 快速开发体验 |
| PDF 导出 | html2pdf.js | 浏览器端 PDF 生成 |
| 数据处理 | Python (pandas, openpyxl, PyPDF2, python-docx) | 多格式文件处理 |
| 图表生成 | Python (matplotlib, plotly) | 服务端图表渲染 |

---

## Skills 详细设计

### 1. data-insight-orchestrator（主控 Skill）

#### SKILL.md

```yaml
---
name: data-insight-orchestrator
description: |
  数据洞察分析主控 skill。负责协调多个 skills 完成完整的数据分析流程：
  1) 接收并识别多种格式文件（Excel/PDF/Word/TXT/CSV）
  2) 询问用户分析侧重点
  3) 调用 data-analysis-principles 应用分析框架
  4) 生成数据可视化图表
  5) 调用 canvas-design 美化设计
  6) 调用 frontend-design 构建展示页面
  
  当用户上传数据文件并要求分析时自动激活。
---
```

#### 核心逻辑

```markdown
# Data Insight Orchestrator

## 触发条件
- 用户上传数据文件（.xlsx, .pdf, .docx, .txt, .csv）
- 用户使用 /analyze-data 命令
- 用户表达"分析数据"、"数据洞察"等意图

## 执行流程

### Phase 1: 文件识别与预处理

1. 扫描用户上传的文件，按类型分类：
   - Excel (.xlsx, .xls) → 使用 xlsx skill 读取
   - PDF (.pdf) → 使用 pdf skill 读取
   - Word (.docx) → 使用 docx skill 读取
   - CSV (.csv) → 使用 pandas 直接读取
   - TXT (.txt) → 直接读取文本内容

2. 输出文件识别摘要：
   ```
   📁 检测到 X 份文件：
      - [文件名] ([类型]) - [大小] - [简要描述]
      ...
   ```

### Phase 2: 了解分析侧重点

**必须在分析前询问用户以下问题：**

```
📋 在开始分析之前，请告诉我：

1. 🎯 核心问题：你最想通过这些数据回答什么问题？
   （例如：销售趋势、用户行为、成本构成...）

2. 📊 关注指标：有特别关注的指标或维度吗？
   （例如：增长率、转化率、某个时间段...）

3. 🎨 用途场景：这份分析的用途是什么？
   □ 内部汇报（简洁专业）
   □ 公开发布（视觉吸引）
   □ 决策支持（数据详尽）

4. 💡 其他要求：还有什么特别需要注意的吗？
   （可选，如：需要对比竞品、关注异常值...）
```

**等待用户回复后再继续**

### Phase 3: 数据分析

1. 加载 data-analysis-principles skill
2. 应用通用分析框架（MECE、金字塔原理等）
3. 根据用户侧重点进行针对性分析
4. 交叉关联多份文件的数据
5. 提取 3-7 个核心结论

**结论输出格式：**
```json
{
  "conclusions": [
    {
      "id": 1,
      "title": "结论标题",
      "description": "详细描述",
      "data_support": "支撑数据",
      "source_files": ["文件1.xlsx", "文件2.pdf"],
      "importance": "high|medium|low",
      "chart_type": "line|bar|pie|scatter|none"
    }
  ],
  "overall_summary": "整体分析摘要"
}
```

### Phase 4: 图表生成

1. 根据每个结论的 chart_type 生成对应图表
2. 使用 scripts/chart_generator.py 生成图表
3. 图表保存到 outputs/charts/
4. 调用 canvas-design skill 美化关键图表

**图表选择规则：**
- 时间趋势 → 折线图 (line)
- 占比构成 → 饼图/环形图 (pie)
- 对比差异 → 柱状图 (bar)
- 分布情况 → 直方图 (histogram)
- 关系探索 → 散点图 (scatter)

### Phase 5: 前端页面构建

1. 调用 frontend-design skill 设计页面
2. 生成 React 组件和页面
3. 集成图表和结论数据
4. 实现 PDF 导出功能
5. 启动本地开发服务器

### Phase 6: 交付

输出：
```
🎉 分析完成！

📊 核心结论：
   1. [结论1标题]
   2. [结论2标题]
   ...

🌐 查看完整报告：
   http://localhost:5173/report

📥 下载 PDF：
   点击页面右上角「导出 PDF」按钮
   或直接访问：outputs/reports/report_[timestamp].pdf
```
```

### 2. data-analysis-principles（分析原则库 Skill）

#### SKILL.md

```yaml
---
name: data-analysis-principles
description: |
  数据分析原则库，包含通用分析框架、数据解读原则、可视化选择规则。
  当进行数据分析时自动加载，确保分析质量和一致性。
---
```

#### references/general-frameworks.md

```markdown
# 通用分析框架

## MECE 原则（Mutually Exclusive, Collectively Exhaustive）
- **相互独立**：各个分类之间不重叠
- **完全穷尽**：所有分类加起来覆盖全部情况
- **应用**：在拆解问题或数据分类时使用

## 金字塔原理
- **结论先行**：先给出核心结论，再展开论据
- **以上统下**：上层结论由下层论据支撑
- **归类分组**：同级论据按逻辑归类
- **逻辑递进**：各组之间有清晰的逻辑顺序

## 5W1H 分析法
- **What**：发生了什么？数据呈现什么现象？
- **Why**：为什么会这样？背后原因是什么？
- **Who**：涉及哪些对象？谁是关键角色？
- **When**：什么时间发生？时间维度的变化？
- **Where**：在哪里发生？地域/渠道差异？
- **How**：如何发生的？程度如何？

## 对比分析框架
- **时间对比**：同比（YoY）、环比（MoM/QoQ）
- **空间对比**：地区、渠道、部门
- **标杆对比**：行业均值、竞品数据、历史最佳
- **目标对比**：实际 vs 计划、完成率
```

#### references/data-interpretation.md

```markdown
# 数据解读原则

## 核心原则

### 1. 异常值检测
- 主动寻找数据中的异常点和离群值
- 异常值可能是错误，也可能是重要洞察
- 对异常值要追问原因，不要轻易忽略

### 2. 基准线思维
- 任何数据都要有参照物才有意义
- 建立对比基准：历史数据、行业均值、目标值
- 单独的数字没有说服力，对比才有洞察

### 3. 相关性 ≠ 因果性
- 两个指标同时变化，不代表一个导致另一个
- 可能存在第三变量（混淆变量）
- 因果关系需要更严谨的验证

### 4. 样本量审视
- 小样本结论谨慎推广
- 关注样本的代表性
- 明确数据覆盖的时间范围和对象范围

### 5. 数据时效性
- 检查数据的采集时间
- 考虑数据是否仍然反映当前情况
- 注意季节性、周期性因素

### 6. 二八法则应用
- 关注贡献最大的 20% 因素
- 在复杂数据中抓住主要矛盾
- 资源有限时优先分析关键部分

## 常见陷阱

### 避免的错误
- ❌ 只看绝对值，忽略相对变化
- ❌ 只看平均值，忽略分布差异
- ❌ 选择性展示有利数据
- ❌ 过度解读小幅波动
- ❌ 忽略数据定义的差异

### 保持的态度
- ✅ 对数据保持好奇和怀疑
- ✅ 多问「为什么」和「所以呢」
- ✅ 承认不确定性，标注置信度
- ✅ 区分事实陈述和主观判断
```

#### references/visualization-rules.md

```markdown
# 可视化选择规则

## 图表类型选择矩阵

| 分析目的 | 推荐图表 | 次选 | 避免 |
|---------|---------|------|------|
| 展示趋势变化 | 折线图 | 面积图 | 饼图 |
| 比较大小差异 | 柱状图 | 条形图 | 折线图 |
| 展示占比构成 | 饼图/环形图 | 堆叠柱状图 | 折线图 |
| 展示分布情况 | 直方图 | 箱线图 | 饼图 |
| 探索变量关系 | 散点图 | 气泡图 | 柱状图 |
| 多维度对比 | 雷达图 | 分组柱状图 | 饼图 |
| 地理分布 | 地图 | 气泡图 | 表格 |

## 设计原则

### 数据墨水比
- 最大化数据信息，最小化非数据元素
- 删除不必要的网格线、边框、装饰
- 每个视觉元素都应该传递信息

### 色彩使用
- 主色调不超过 5 种
- 用色彩强调重点，而非装饰
- 考虑色盲友好（避免红绿对比）
- 深色表示大值，浅色表示小值

### 标注规范
- 图表必须有清晰的标题
- 坐标轴必须有标签和单位
- 数据来源要标注
- 关键数据点可以直接标注数值

## 常见错误

- ❌ 饼图超过 5 个分类
- ❌ 3D 效果扭曲数据比例
- ❌ Y 轴不从 0 开始（柱状图）
- ❌ 双 Y 轴误导比较
- ❌ 过多颜色造成视觉混乱
```

#### references/personal-methodology.md

```markdown
# 个人方法论

> 此部分待补充，可以包含：
> - 你在内容创作中总结的数据分析经验
> - 特定领域的分析模板
> - 个人偏好的呈现方式

## 待补充内容

### 内容创作领域分析框架
- [ ] 待补充

### 常用分析模板
- [ ] 待补充

### 个人经验总结
- [ ] 待补充
```

### 3. analyze-data.md（Slash Command）

```markdown
---
name: analyze-data
description: 启动数据洞察分析流程，支持多格式文件的智能分析
argument-hint: [可选：分析主题描述]
---

请使用 data-insight-orchestrator skill 开始数据分析流程。

如果用户已上传文件，直接开始 Phase 1（文件识别）。
如果用户未上传文件，提示用户上传需要分析的数据文件。

支持的文件格式：
- Excel (.xlsx, .xls)
- PDF (.pdf)
- Word (.docx)
- CSV (.csv)
- TXT (.txt)

分析主题：$ARGUMENTS
```

---

## 前端设计规范

### 页面布局

```
┌─────────────────────────────────────────────────────────────┐
│  Header                                        [导出 PDF]   │
│  数据洞察分析报告 - [主题]                                    │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  整体摘要卡片                                         │   │
│  │  "基于 X 份文件的综合分析，核心发现如下..."            │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                             │
│  ┌─────────────────────┐  ┌─────────────────────┐          │
│  │  结论卡片 1          │  │  结论卡片 2          │          │
│  │  [重要度标签]        │  │  [重要度标签]        │          │
│  │  标题               │  │  标题               │          │
│  │  描述文字           │  │  描述文字           │          │
│  │  [数据来源标签]      │  │  [数据来源标签]      │          │
│  │  ┌───────────────┐ │  │  ┌───────────────┐ │          │
│  │  │    图表       │ │  │  │    图表       │ │          │
│  │  └───────────────┘ │  │  └───────────────┘ │          │
│  └─────────────────────┘  └─────────────────────┘          │
│                                                             │
│  ┌─────────────────────┐  ┌─────────────────────┐          │
│  │  结论卡片 3          │  │  结论卡片 4          │          │
│  │  ...                │  │  ...                │          │
│  └─────────────────────┘  └─────────────────────┘          │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│  Footer                                                     │
│  数据来源：[文件列表] | 分析时间：[时间戳]                     │
└─────────────────────────────────────────────────────────────┘
```

### 组件设计

#### InsightCard（结论卡片）

```jsx
// 属性
{
  title: string,           // 结论标题
  description: string,     // 详细描述
  importance: 'high' | 'medium' | 'low',  // 重要度
  sourceFiles: string[],   // 数据来源文件
  chartData: object,       // 图表数据
  chartType: string        // 图表类型
}

// 样式要求
- 卡片圆角：12px
- 阴影：subtle drop shadow
- 重要度标签颜色：high=红色, medium=橙色, low=蓝色
- hover 效果：轻微上浮
```

#### ChartContainer（图表容器）

```jsx
// 支持的图表类型
- LineChart：折线图
- BarChart：柱状图
- PieChart：饼图
- ScatterChart：散点图
- AreaChart：面积图

// 交互功能
- Tooltip：hover 显示具体数值
- Legend：图例可点击筛选
- Responsive：自适应容器宽度
```

#### ExportButton（导出按钮）

```jsx
// 功能
- 点击触发 PDF 导出
- 显示加载状态
- 导出完成后自动下载

// 导出配置
- 页面尺寸：A4
- 方向：纵向
- 边距：20mm
- 图表质量：高清
```

### 设计风格指南

#### 色彩方案

```css
/* 主色调 */
--primary: #2563EB;        /* 品牌蓝 */
--primary-light: #3B82F6;
--primary-dark: #1D4ED8;

/* 语义色 */
--success: #10B981;        /* 正向/增长 */
--warning: #F59E0B;        /* 警告/关注 */
--danger: #EF4444;         /* 负向/下降 */

/* 中性色 */
--text-primary: #1F2937;
--text-secondary: #6B7280;
--background: #F9FAFB;
--card-bg: #FFFFFF;
--border: #E5E7EB;

/* 图表色板 */
--chart-1: #2563EB;
--chart-2: #10B981;
--chart-3: #F59E0B;
--chart-4: #8B5CF6;
--chart-5: #EC4899;
```

#### 字体规范

```css
/* 字体族 */
font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;

/* 字号层级 */
--text-xs: 12px;
--text-sm: 14px;
--text-base: 16px;
--text-lg: 18px;
--text-xl: 20px;
--text-2xl: 24px;
--text-3xl: 30px;

/* 应用 */
页面标题：text-3xl, font-bold
卡片标题：text-xl, font-semibold
正文：text-base, font-normal
辅助文字：text-sm, text-secondary
```

---

## 开发计划

### Phase 1: 基础设施（Day 1）

- [ ] 安装 frontend-design skill
- [ ] 初始化 React + Vite + Tailwind 项目
- [ ] 创建项目目录结构
- [ ] 配置 CLAUDE.md

### Phase 2: Skills 开发（Day 2-3）

- [ ] 创建 data-insight-orchestrator skill
  - [ ] SKILL.md 主文件
  - [ ] file_processor.py 文件处理脚本
  - [ ] chart_generator.py 图表生成脚本
- [ ] 创建 data-analysis-principles skill
  - [ ] SKILL.md 主文件
  - [ ] 通用分析框架文档
  - [ ] 数据解读原则文档
  - [ ] 可视化选择规则文档
- [ ] 创建 analyze-data.md 命令

### Phase 3: 前端开发（Day 4-5）

- [ ] 实现基础组件
  - [ ] Header 组件
  - [ ] InsightCard 组件
  - [ ] ChartContainer 组件
  - [ ] DataSourceBadge 组件
- [ ] 实现 Report 页面
- [ ] 集成 Recharts 图表
- [ ] 实现响应式布局

### Phase 4: 功能集成（Day 6）

- [ ] 实现 PDF 导出功能
- [ ] 数据流打通（Python → JSON → React）
- [ ] 整体流程调试

### Phase 5: 优化完善（Day 7）

- [ ] UI 细节优化
- [ ] 错误处理
- [ ] 文档完善
- [ ] 测试验收

---

## 验收标准

### 功能验收

1. **文件处理**
   - [ ] 能正确识别和读取 5 种格式文件
   - [ ] 多文件上传时能正确关联分析

2. **交互流程**
   - [ ] 分析前会询问用户侧重点
   - [ ] 流程清晰，有进度提示

3. **分析质量**
   - [ ] 结论符合分析原则
   - [ ] 结论有数据支撑
   - [ ] 来源文件标注正确

4. **可视化**
   - [ ] 图表类型选择合理
   - [ ] 图表可交互（hover/点击）
   - [ ] 图表美观专业

5. **报告输出**
   - [ ] 网页正常显示
   - [ ] PDF 导出正常
   - [ ] 导出内容完整

### 非功能验收

1. **性能**
   - 页面加载时间 < 3 秒
   - PDF 导出时间 < 10 秒

2. **兼容性**
   - 支持 Chrome、Safari、Firefox
   - 响应式适配移动端

3. **代码质量**
   - 组件职责单一
   - 代码有适当注释
   - 无明显 bug

---

## 使用示例

### 示例场景

**用户**：我有一份销售数据 Excel 和一份用户调研 PDF，帮我分析一下

**Claude**：
```
📁 检测到 2 份文件：
   - 销售数据.xlsx (Excel) - 包含 12 个月的销售记录
   - 用户调研报告.pdf (PDF) - 用户满意度调研结果

📋 在开始分析之前，请告诉我：

1. 🎯 核心问题：你最想通过这些数据回答什么问题？
2. 📊 关注指标：有特别关注的指标或维度吗？
3. 🎨 用途场景：这份分析的用途是什么？
4. 💡 其他要求：还有什么特别需要注意的吗？
```

**用户**：想了解销售下滑的原因，重点关注 Q3 数据，用于内部汇报

**Claude**：
```
🔍 正在分析数据...

应用分析框架：
- MECE 拆解销售影响因素
- 对比分析 Q3 vs Q2 数据
- 交叉分析销售数据与用户满意度

✅ 分析完成！发现 5 个核心结论：

1. 🔴 [高重要性] Q3 销售额环比下降 23%
   主要受华东区域拖累，该区域下降 35%
   
2. 🟡 [中重要性] 用户满意度与复购率强相关
   满意度每提升 10 分，复购率提升 8%
   
3. ...

📊 正在生成可视化图表...
🎨 正在构建报告页面...

🚀 报告已就绪！
   访问: http://localhost:5173/report
   
📥 点击页面右上角可导出 PDF
```

---

## 附录

### A. 依赖安装命令

```bash
# Python 依赖
pip install pandas openpyxl PyPDF2 python-docx matplotlib plotly

# 前端依赖
npm create vite@latest src -- --template react
cd src
npm install
npm install tailwindcss postcss autoprefixer
npm install recharts
npm install html2pdf.js
npx tailwindcss init -p
```

### B. 需要安装的 Skills

```bash
# 进入项目 skills 目录
cd .claude/skills

# 安装 frontend-design
git clone --depth 1 --filter=blob:none --sparse https://github.com/anthropics/skills.git temp
cd temp
git sparse-checkout set skills/frontend-design
mv skills/frontend-design ../frontend-design
cd ..
rm -rf temp
```

### C. 参考资源

- [Anthropic Skills 官方仓库](https://github.com/anthropics/skills)
- [Recharts 文档](https://recharts.org/)
- [Tailwind CSS 文档](https://tailwindcss.com/)
- [html2pdf.js 文档](https://github.com/eKoopmans/html2pdf.js)

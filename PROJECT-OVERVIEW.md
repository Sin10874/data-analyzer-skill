# Data Insight Analyzer - 项目总览

> 数据洞察分析系统 - 智能数据分析与可视化报告生成工具

---

## 1. 项目目录结构

```
excel-skill/
├── .claude/                              # Claude 配置目录
│   ├── commands/
│   │   └── analyze-data.md              # 数据分析命令入口
│   └── skills/
│       ├── data-insight-orchestrator/   # 【主控 Skill】分析流程编排
│       │   ├── SKILL.md                 # Skill 定义文件
│       │   └── scripts/
│       │       ├── file_processor.py    # 多格式文件处理器
│       │       ├── chart_generator.py   # 可视化图表生成器
│       │       └── report_builder.py    # 报告数据构建器
│       └── data-analysis-principles/    # 【分析原则库】方法论参考
│           ├── SKILL.md                 # Skill 定义文件
│           └── references/
│               ├── general-frameworks.md    # 通用分析框架
│               ├── data-interpretation.md   # 数据解读原则
│               └── visualization-rules.md   # 可视化规则
│
├── src/                                  # 前端源码
│   ├── App.jsx                          # 主应用组件
│   ├── main.jsx                         # 入口文件
│   ├── index.css                        # 全局样式与动画
│   ├── pages/
│   │   └── Report.jsx                   # 报告展示页面
│   ├── components/
│   │   ├── Header.jsx                   # 顶部导航栏
│   │   ├── InsightCard.jsx              # 洞察卡片组件
│   │   ├── ChartContainer.jsx           # 图表渲染容器
│   │   ├── ExportButton.jsx             # PDF 导出按钮
│   │   └── DataSourceBadge.jsx          # 数据源标签
│   └── utils/
│       ├── pdfExporter.js               # PDF 导出工具
│       └── chartConfig.js               # 图表配置常量
│
├── outputs/                              # 输出目录
│   ├── charts/                          # 生成的图表文件
│   └── reports/
│       └── report.json                  # 报告数据文件
│
├── uploads/                              # 用户上传文件目录
├── venv/                                 # Python 虚拟环境
├── public/                               # 静态资源
│
├── CLAUDE.md                            # 项目说明文档
├── package.json                         # Node.js 依赖配置
├── vite.config.js                       # Vite 构建配置
├── tailwind.config.js                   # Tailwind CSS 配置
├── postcss.config.js                    # PostCSS 配置
└── index.html                           # HTML 入口文件
```

---

## 2. Skills 清单

| Skill 名称 | 类型 | 职责说明 |
|-----------|------|---------|
| **data-insight-orchestrator** | 主控 Skill | 协调整个分析流程，包括文件处理、用户交互、分析执行、图表生成、报告构建 |
| **data-analysis-principles** | 参考库 Skill | 提供分析方法论和框架，确保分析质量和一致性 |

### 2.1 data-insight-orchestrator（主控 Skill）

**核心职责**：端到端编排数据分析流程

| 阶段 | 功能 | 对应脚本 |
|-----|------|---------|
| Phase 1 | 文件识别与预处理 | `file_processor.py` |
| Phase 2 | 了解分析侧重点 | - (交互式对话) |
| Phase 3 | 数据分析 | 调用 data-analysis-principles |
| Phase 4 | 图表生成 | `chart_generator.py` |
| Phase 5 | 报告构建 | `report_builder.py` |
| Phase 6 | 交付与导出 | 前端渲染 |

### 2.2 data-analysis-principles（分析原则库）

**核心职责**：提供分析框架和方法论参考

| 参考文件 | 内容 |
|---------|------|
| `general-frameworks.md` | MECE原则、金字塔原理、5W1H、对比分析框架 |
| `data-interpretation.md` | 异常值检测、基准线思维、相关性分析、样本量审视 |
| `visualization-rules.md` | 图表选择矩阵、设计原则、常见错误 |

---

## 3. 执行流程图

### 3.1 整体流程

```mermaid
flowchart TD
    subgraph 用户触发
        A[用户上传文件到 uploads/] --> B[执行 /analyze-data 命令]
    end

    subgraph data-insight-orchestrator
        B --> C[Phase 1: 文件识别与预处理]
        C --> D[Phase 2: 询问分析侧重点]
        D --> E[Phase 3: 数据分析]
        E --> F[Phase 4: 图表生成]
        F --> G[Phase 5: 报告构建]
        G --> H[Phase 6: 交付]
    end

    subgraph data-analysis-principles
        E -.-> I[MECE原则]
        E -.-> J[金字塔原理]
        E -.-> K[5W1H分析]
        E -.-> L[对比分析框架]
    end

    subgraph 输出
        H --> M[report.json]
        M --> N[前端页面展示]
        N --> O[PDF 导出]
    end

    style A fill:#e1f5fe
    style B fill:#fff3e0
    style C fill:#f3e5f5
    style D fill:#f3e5f5
    style E fill:#f3e5f5
    style F fill:#f3e5f5
    style G fill:#f3e5f5
    style H fill:#f3e5f5
    style N fill:#e8f5e9
```

### 3.2 Skill 调用关系

```mermaid
flowchart LR
    subgraph 入口
        CMD[/analyze-data]
    end

    subgraph Skills
        ORCH[data-insight-orchestrator<br/>主控 Skill]
        PRIN[data-analysis-principles<br/>分析原则库]
    end

    subgraph Python 脚本
        FP[file_processor.py]
        CG[chart_generator.py]
        RB[report_builder.py]
    end

    subgraph 前端
        REACT[React 报告页面]
    end

    CMD --> ORCH
    ORCH --> FP
    ORCH -.->|参考| PRIN
    ORCH --> CG
    ORCH --> RB
    RB --> REACT

    style ORCH fill:#ffecb3
    style PRIN fill:#c8e6c9
```

### 3.3 组件渲染流程

```mermaid
flowchart TD
    subgraph 前端页面
        APP[App.jsx] --> REPORT[Report.jsx]
        REPORT --> HEADER[Header.jsx]
        REPORT --> INSIGHT[InsightCard.jsx]
        INSIGHT --> CHART[ChartContainer.jsx]
        INSIGHT --> BADGE[DataSourceBadge.jsx]
        HEADER --> EXPORT[ExportButton.jsx]
    end

    subgraph 数据源
        JSON[(report.json)]
    end

    subgraph 输出
        PDF[PDF 文件]
    end

    JSON --> REPORT
    EXPORT --> PDF
```

---

## 4. 数据流说明

### 4.1 数据流转图

```mermaid
flowchart LR
    subgraph 输入层
        U1[Excel .xlsx/.xls]
        U2[PDF .pdf]
        U3[Word .docx]
        U4[CSV .csv]
        U5[TXT .txt]
    end

    subgraph 处理层
        FP[FileProcessor<br/>文件处理器]
        AN[分析引擎<br/>+分析原则库]
        CG[ChartGenerator<br/>图表生成器]
        RB[ReportBuilder<br/>报告构建器]
    end

    subgraph 输出层
        JSON[(report.json)]
        PNG[图表 PNG]
        HTML[图表 HTML]
    end

    subgraph 展示层
        WEB[React 页面]
        PDF[PDF 导出]
    end

    U1 & U2 & U3 & U4 & U5 --> FP
    FP -->|结构化数据| AN
    AN -->|分析结论| CG
    AN -->|分析结论| RB
    CG --> PNG & HTML
    RB --> JSON
    JSON --> WEB
    WEB --> PDF
```

### 4.2 代码执行顺序

用户触发分析后，代码执行的具体顺序：

| 步骤 | 执行内容 | 输入 | 输出 |
|-----|---------|------|------|
| 1 | `FileProcessor.scan_files()` | `uploads/` 目录 | 文件列表 |
| 2 | `FileProcessor.read_*()` | 各格式文件 | 结构化数据 + 统计信息 |
| 3 | 用户交互 | - | 分析侧重点（核心问题/指标/场景） |
| 4 | 应用分析原则 | 数据 + 侧重点 | 3-7 个核心结论 |
| 5 | `ChartGenerator.generate_*()` | 结论数据 | PNG/HTML 图表 |
| 6 | `ReportBuilder.build_report()` | 结论 + 图表 | 报告对象 |
| 7 | `ReportBuilder.save_report()` | 报告对象 | `report.json` |
| 8 | React 前端加载 | `report.json` | 页面渲染 |
| 9 | `exportToPDF()` | DOM 元素 | PDF 文件 |

### 4.3 报告数据结构

```json
{
  "meta": {
    "title": "报告标题",
    "generated_at": "2025-01-07T10:30:00Z",
    "version": "1.0"
  },
  "summary": {
    "overall": "整体分析摘要",
    "total_conclusions": 5,
    "high_importance_count": 2,
    "source_files": ["sales.xlsx", "feedback.pdf"]
  },
  "analysis_focus": {
    "core_question": "核心问题",
    "focus_metrics": "关注指标",
    "usage_scenario": "用途场景"
  },
  "conclusions": [
    {
      "id": 1,
      "title": "结论标题",
      "description": "详细描述",
      "data_support": "数据支撑",
      "importance": "high|medium|low",
      "chart_type": "bar|line|pie|scatter|area",
      "chart_data": { ... }
    }
  ]
}
```

---

## 5. 扩展指南

### 5.1 新增分析原则

**修改位置**：`.claude/skills/data-analysis-principles/references/`

| 操作 | 文件 | 说明 |
|-----|------|------|
| 添加通用框架 | `general-frameworks.md` | 新增如 SWOT、PEST 等分析框架 |
| 添加解读原则 | `data-interpretation.md` | 新增数据解读方法和陷阱警示 |
| 添加可视化规则 | `visualization-rules.md` | 新增图表选择和设计规范 |
| 创建新分类 | 新建 `.md` 文件 | 如 `industry-specific.md` 行业专用原则 |

**示例：添加 SWOT 分析框架**

编辑 `general-frameworks.md`，添加：

```markdown
## SWOT 分析

### 定义
- **S**trengths（优势）：内部有利因素
- **W**eaknesses（劣势）：内部不利因素
- **O**pportunities（机会）：外部有利因素
- **T**hreats（威胁）：外部不利因素

### 应用场景
- 战略规划分析
- 竞争态势评估
- 产品定位决策
```

### 5.2 新增支持的文件格式

**主要修改文件**：`.claude/skills/data-insight-orchestrator/scripts/file_processor.py`

**步骤**：

1. **添加格式常量**（约第 15 行）
```python
SUPPORTED_FORMATS = {
    'excel': ['.xlsx', '.xls'],
    'pdf': ['.pdf'],
    'word': ['.docx'],
    'csv': ['.csv'],
    'txt': ['.txt'],
    'json': ['.json'],  # 新增
}
```

2. **添加读取方法**
```python
def read_json(self, file_path: str) -> dict:
    """读取 JSON 文件"""
    import json
    with open(file_path, 'r', encoding='utf-8') as f:
        data = json.load(f)
    return {
        'file_name': os.path.basename(file_path),
        'file_type': 'json',
        'content': data,
        'stats': {'keys': list(data.keys()) if isinstance(data, dict) else len(data)}
    }
```

3. **更新 scan_files() 方法**（添加格式识别）
```python
elif ext == '.json':
    result = self.read_json(file_path)
```

4. **安装依赖**（如需要）
```bash
pip install <new-library>
```

### 5.3 新增图表类型

**修改文件**：
- Python 端：`.claude/skills/data-insight-orchestrator/scripts/chart_generator.py`
- 前端：`src/components/ChartContainer.jsx`

**Python 端示例（添加雷达图）**：

```python
def generate_radar_chart(self, data: dict, title: str, output_name: str):
    """生成雷达图"""
    categories = data['categories']
    values = data['values']

    fig = go.Figure(data=go.Scatterpolar(
        r=values,
        theta=categories,
        fill='toself'
    ))
    fig.update_layout(title=title)
    # ... 保存逻辑
```

**前端示例**：

```jsx
// ChartContainer.jsx
import { RadarChart, Radar, PolarGrid } from 'recharts';

const renderRadar = (data) => (
  <RadarChart data={data}>
    <PolarGrid />
    <Radar dataKey="value" fill="#8884d8" />
  </RadarChart>
);
```

### 5.4 自定义前端样式

**修改文件**：

| 需求 | 文件 |
|-----|------|
| 修改配色方案 | `tailwind.config.js` → `theme.extend.colors` |
| 修改图表颜色 | `src/utils/chartConfig.js` → `CHART_COLORS` |
| 添加动画效果 | `src/index.css` → `@keyframes` |
| 修改字体 | `tailwind.config.js` → `theme.extend.fontFamily` |

---

## 6. 技术栈一览

### 前端

| 技术 | 版本 | 用途 |
|-----|------|------|
| React | 18.3.1 | UI 框架 |
| Vite | 6.0.7 | 构建工具 |
| Tailwind CSS | 3.4.17 | 样式框架 |
| Recharts | 2.15.0 | 图表库 |
| html2pdf.js | 0.10.2 | PDF 导出 |

### 后端

| 技术 | 用途 |
|-----|------|
| Python 3.13 | 脚本运行时 |
| pandas | 数据处理 |
| openpyxl | Excel 读取 |
| PyPDF2 | PDF 读取 |
| python-docx | Word 读取 |
| plotly | 交互式图表 |
| matplotlib | 静态图表 |

---

## 7. 快速参考

### 常用命令

```bash
# 启动前端开发服务器
npm run dev

# 构建生产版本
npm run build

# 激活 Python 环境
source venv/bin/activate

# 测试文件处理
python .claude/skills/data-insight-orchestrator/scripts/file_processor.py

# 生成测试报告
python .claude/skills/data-insight-orchestrator/scripts/report_builder.py
```

### 关键文件速查

| 功能 | 文件路径 |
|-----|---------|
| 分析入口命令 | `.claude/commands/analyze-data.md` |
| 主控 Skill | `.claude/skills/data-insight-orchestrator/SKILL.md` |
| 分析原则库 | `.claude/skills/data-analysis-principles/` |
| 报告页面 | `src/pages/Report.jsx` |
| 图表组件 | `src/components/ChartContainer.jsx` |
| 报告输出 | `outputs/reports/report.json` |
| 上传目录 | `uploads/` |

---

*文档生成时间：2026-01-07*

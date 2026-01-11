# Data Insight Analyzer

数据洞察分析系统 - 智能数据分析与可视化报告生成工具。

## 项目简介

Data Insight Analyzer 是一个智能数据分析系统，能够：
- 接收并处理多种格式的数据文件（Excel、PDF、Word、TXT、CSV）
- 通过交互式对话了解用户的分析侧重点
- 基于分析原则库自动提取核心数据结论
- 生成专业的数据可视化图表
- 将分析结果呈现在设计精美的前端页面上
- 支持一键导出 PDF 报告

## 快速开始

### 启动前端

```bash
# 激活 Python 虚拟环境
source venv/bin/activate

# 安装依赖（如未安装）
npm install

# 启动开发服务器
npm run dev
```

访问 http://localhost:5173 查看报告页面。

### 使用 /analyze-data 命令

1. 将数据文件放入 `uploads/` 目录
2. 在 Claude 中使用 `/analyze-data` 命令
3. 按提示回答分析侧重点问题
4. 等待分析完成，查看生成的报告

## 目录结构

```
excel-skill/
├── .claude/
│   ├── commands/
│   │   └── analyze-data.md          # 分析命令
│   └── skills/
│       ├── data-insight-orchestrator/    # 主控 skill
│       │   ├── SKILL.md
│       │   └── scripts/
│       │       ├── file_processor.py     # 文件处理
│       │       ├── chart_generator.py    # 图表生成
│       │       └── report_builder.py     # 报告构建
│       └── data-analysis-principles/     # 分析原则库
│           ├── SKILL.md
│           └── references/
├── src/                              # 前端源码
│   ├── components/                   # React 组件
│   ├── pages/                        # 页面
│   └── utils/                        # 工具函数
├── outputs/                          # 输出目录
│   ├── charts/                       # 图表文件
│   └── reports/                      # 报告 JSON
├── uploads/                          # 用户上传文件
├── venv/                             # Python 虚拟环境
└── package.json
```

## 支持的文件格式

| 格式 | 扩展名 | 处理方式 |
|------|--------|----------|
| Excel | .xlsx, .xls | openpyxl + pandas |
| PDF | .pdf | PyPDF2 |
| Word | .docx | python-docx |
| CSV | .csv | pandas |
| TXT | .txt | 原生读取 |

## 技术栈

### 前端
- React 18
- Tailwind CSS
- Recharts (图表)
- html2pdf.js (PDF 导出)
- Vite (构建工具)

### 后端处理
- Python 3.13
- pandas (数据处理)
- matplotlib / plotly (图表生成)

## 分析原则库

系统内置以下分析框架：
- **MECE 原则** - 相互独立，完全穷尽
- **金字塔原理** - 结论先行，以上统下
- **5W1H 分析法** - What, Why, Who, When, Where, How
- **对比分析框架** - 时间/空间/标杆/目标对比

详见 `.claude/skills/data-analysis-principles/references/`

## 开发命令

```bash
npm run dev      # 启动开发服务器
npm run build    # 构建生产版本
npm run preview  # 预览生产构建
```

## Python 脚本使用

```bash
# 激活虚拟环境
source venv/bin/activate

# 处理上传的文件
python .claude/skills/data-insight-orchestrator/scripts/file_processor.py

# 生成测试图表
python .claude/skills/data-insight-orchestrator/scripts/chart_generator.py

# 生成示例报告
python .claude/skills/data-insight-orchestrator/scripts/report_builder.py
```

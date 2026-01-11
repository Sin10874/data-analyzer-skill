# Data Insight Analyzer

> 智能数据分析与可视化报告生成工具

<div align="center">

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-18.3-blue)](https://reactjs.org/)
[![Python](https://img.shields.io/badge/Python-3.13-green)](https://www.python.org/)

</div>

## 简介

Data Insight Analyzer 是一个智能数据分析系统，能够自动分析多种格式的数据文件，生成专业的可视化报告。

### 核心功能

- 多格式文件支持：Excel、PDF、Word、CSV、TXT
- 交互式分析对话：了解用户的分析侧重点
- 智能数据洞察：基于分析原则库自动提取核心结论
- 数据可视化：自动生成专业的图表
- 精美报告页面：设计美观的前端展示
- PDF 导出：一键导出分析报告

## 技术栈

### 前端
- **React 18** - 用户界面框架
- **Tailwind CSS** - 样式框架
- **Recharts** - 数据可视化图表库
- **html2pdf.js** - PDF 导出功能
- **Vite** - 构建工具

### 后端处理
- **Python 3.13+** - 数据处理语言
- **pandas** - 数据处理与分析
- **openpyxl** - Excel 文件处理
- **matplotlib / plotly** - 图表生成

## 快速开始

### 环境要求

- Node.js 18+
- Python 3.13+

### 安装与运行

```bash
# 1. 克隆项目
git clone https://github.com/your-username/data-insight-analyzer.git
cd data-insight-analyzer

# 2. 安装前端依赖
npm install

# 3. 创建 Python 虚拟环境
python3 -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# 4. 安装 Python 依赖
pip install pandas openpyxl PyPDF2 python-docx matplotlib plotly

# 5. 启动开发服务器
npm run dev
```

访问 http://localhost:5173 查看报告页面。

## 目录结构

```
excel-skill/
├── .claude/                      # Claude Code 技能配置
│   ├── commands/                 # 自定义命令
│   └── skills/                   # 技能脚本
│       ├── data-insight-orchestrator/    # 主控 skill
│       └── data-analysis-principles/     # 分析原则库
├── src/                          # 前端源码
│   ├── components/               # React 组件
│   ├── pages/                    # 页面
│   └── utils/                    # 工具函数
├── outputs/                      # 输出目录（gitignore）
│   ├── charts/                   # 图表文件
│   └── reports/                  # 报告 JSON
├── uploads/                      # 用户上传文件（gitignore）
├── public/                       # 静态资源
├── .gitignore
├── package.json
├── README.md
└── CLAUDE.md                     # 项目说明文档
```

## 使用方法

### 1. 准备数据文件

将您的数据文件放入 `uploads/` 目录。支持以下格式：

| 格式 | 扩展名 |
|------|--------|
| Excel | .xlsx, .xls |
| PDF | .pdf |
| Word | .docx |
| CSV | .csv |
| TXT | .txt |

### 2. 使用 Claude Code 分析

如果您安装了 Claude Code，可以使用内置命令：

```bash
/analyze-data
```

按提示回答分析侧重点问题，等待分析完成。

### 3. 查看报告

分析完成后，报告将自动在浏览器中打开。您可以：
- 浏览数据洞察卡片
- 交互式查看图表
- 点击导出按钮保存为 PDF

## 分析原则库

系统内置以下分析框架：

- **MECE 原则** - 相互独立，完全穷尽
- **金字塔原理** - 结论先行，以上统下
- **5W1H 分析法** - What, Why, Who, When, Where, How
- **对比分析框架** - 时间/空间/标杆/目标对比

## 开发命令

```bash
npm run dev      # 启动开发服务器
npm run build    # 构建生产版本
npm run preview  # 预览生产构建
```

## 贡献指南

欢迎贡献代码！请遵循以下步骤：

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](LICENSE) 文件

## 作者

您的名字 - [@your_username](https://github.com/your_username)

## 致谢

- [Claude Code](https://claude.com/claude-code) - AI 辅助开发工具
- [Recharts](https://recharts.org/) - 声明式 React 图表库
- [Tailwind CSS](https://tailwindcss.com/) - 原子化 CSS 框架

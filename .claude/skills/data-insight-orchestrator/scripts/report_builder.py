#!/usr/bin/env python3
"""
报告构建器 - 将分析结论和图表整合为前端可用的 JSON 格式
"""

import json
from pathlib import Path
from datetime import datetime
from typing import Optional


class ReportBuilder:
    """报告构建器"""

    def __init__(self, output_dir: str = 'outputs/reports'):
        self.output_dir = Path(output_dir)
        self.output_dir.mkdir(parents=True, exist_ok=True)

    def build_report(
        self,
        title: str,
        overall_summary: str,
        conclusions: list,
        source_files: list,
        analysis_focus: Optional[dict] = None
    ) -> dict:
        """构建完整的报告数据结构"""

        report = {
            'meta': {
                'title': title,
                'generated_at': datetime.now().isoformat(),
                'version': '1.0'
            },
            'summary': {
                'overall': overall_summary,
                'total_conclusions': len(conclusions),
                'high_importance_count': len([c for c in conclusions if c.get('importance') == 'high']),
                'source_files': source_files
            },
            'analysis_focus': analysis_focus or {},
            'conclusions': conclusions
        }

        return report

    def save_report(self, report: dict, filename: str = 'report.json') -> str:
        """保存报告到 JSON 文件"""
        output_path = self.output_dir / filename

        with open(output_path, 'w', encoding='utf-8') as f:
            json.dump(report, f, ensure_ascii=False, indent=2)

        return str(output_path)

    def create_sample_report(self) -> dict:
        """创建示例报告（用于测试前端）"""

        conclusions = [
            {
                'id': 1,
                'title': 'Q3 销售额环比下降 23%',
                'description': '第三季度销售额为 850 万元，相比 Q2 的 1100 万元下降了 23%。主要受华东区域拖累，该区域下降 35%，需要重点关注。',
                'data_support': 'Q2: 1100万 → Q3: 850万，降幅 250万',
                'source_files': ['销售数据.xlsx'],
                'importance': 'high',
                'chart_type': 'line',
                'chart_data': {
                    'x_labels': ['Q1', 'Q2', 'Q3', 'Q4'],
                    'series': {
                        '实际': [980, 1100, 850, None],
                        '目标': [1000, 1000, 1000, 1000]
                    },
                    'x_title': '季度',
                    'y_title': '销售额（万元）'
                }
            },
            {
                'id': 2,
                'title': '用户满意度与复购率强相关',
                'description': '通过交叉分析发现，用户满意度每提升 10 分，复购率平均提升 8%。满意度低于 60 分的用户复购率仅 12%，而高于 80 分的用户复购率达 45%。',
                'data_support': '相关系数 r=0.82，P<0.01',
                'source_files': ['用户调研报告.pdf', '销售数据.xlsx'],
                'importance': 'high',
                'chart_type': 'scatter',
                'chart_data': {
                    'x': [45, 52, 58, 65, 72, 78, 85, 90],
                    'y': [8, 12, 18, 25, 32, 38, 45, 52],
                    'labels': ['用户群1', '用户群2', '用户群3', '用户群4', '用户群5', '用户群6', '用户群7', '用户群8'],
                    'x_title': '满意度评分',
                    'y_title': '复购率（%）'
                }
            },
            {
                'id': 3,
                'title': '华东区域占总销售的 42%',
                'description': '从区域分布来看，华东区域贡献了最大的销售份额（42%），其次是华南（28%）和华北（18%）。西部和其他区域占比较小，合计仅 12%。',
                'data_support': '华东 42%，华南 28%，华北 18%，西部 8%，其他 4%',
                'source_files': ['销售数据.xlsx'],
                'importance': 'medium',
                'chart_type': 'pie',
                'chart_data': {
                    'labels': ['华东', '华南', '华北', '西部', '其他'],
                    'values': [42, 28, 18, 8, 4]
                }
            },
            {
                'id': 4,
                'title': '线上渠道增速超过线下',
                'description': '线上渠道同比增长 35%，而线下渠道仅增长 8%。线上占比从去年的 25% 提升到今年的 38%，渠道结构正在发生显著变化。',
                'data_support': '线上同比 +35%，线下同比 +8%',
                'source_files': ['销售数据.xlsx'],
                'importance': 'medium',
                'chart_type': 'bar',
                'chart_data': {
                    'x_labels': ['线上渠道', '线下渠道'],
                    'series': {
                        '去年': [250, 750],
                        '今年': [338, 810]
                    },
                    'x_title': '渠道',
                    'y_title': '销售额（万元）'
                }
            },
            {
                'id': 5,
                'title': '新客获取成本上升 18%',
                'description': '今年新客获取成本（CAC）为 180 元/人，相比去年的 152 元上升了 18%。主要原因是竞争加剧和广告成本上涨。',
                'data_support': 'CAC: 152元 → 180元，涨幅 18%',
                'source_files': ['销售数据.xlsx'],
                'importance': 'low',
                'chart_type': 'bar',
                'chart_data': {
                    'x_labels': ['2023年', '2024年'],
                    'series': {
                        'CAC（元）': [152, 180]
                    },
                    'x_title': '年份',
                    'y_title': '获客成本（元）'
                }
            }
        ]

        report = self.build_report(
            title='销售数据分析报告',
            overall_summary='基于销售数据和用户调研报告的综合分析，发现 Q3 销售下滑主要受华东区域影响，用户满意度与复购率存在强相关性。建议：1) 重点改善华东区域服务质量；2) 加强满意度管理提升复购；3) 加速线上渠道建设。',
            conclusions=conclusions,
            source_files=['销售数据.xlsx', '用户调研报告.pdf'],
            analysis_focus={
                'core_question': '销售下滑的原因',
                'focus_metrics': 'Q3 数据、复购率',
                'usage_scenario': '内部汇报'
            }
        )

        return report


def main():
    """生成示例报告"""
    builder = ReportBuilder()
    report = builder.create_sample_report()
    output_path = builder.save_report(report)
    print(f"示例报告已生成: {output_path}")


if __name__ == '__main__':
    main()

#!/usr/bin/env python3
"""
图表生成器 - 根据数据和结论生成可视化图表
支持：折线图、柱状图、饼图、散点图、面积图
"""

import json
from pathlib import Path
from datetime import datetime

import matplotlib.pyplot as plt
import matplotlib.font_manager as fm
import plotly.express as px
import plotly.graph_objects as go
import pandas as pd

# 设置中文字体
plt.rcParams['font.sans-serif'] = ['Arial Unicode MS', 'SimHei', 'DejaVu Sans']
plt.rcParams['axes.unicode_minus'] = False

# 图表配色方案
CHART_COLORS = [
    '#2563EB',  # 主蓝色
    '#10B981',  # 绿色
    '#F59E0B',  # 橙色
    '#8B5CF6',  # 紫色
    '#EC4899',  # 粉色
    '#06B6D4',  # 青色
    '#EF4444',  # 红色
]


class ChartGenerator:
    """图表生成器"""

    def __init__(self, output_dir: str = 'outputs/charts'):
        self.output_dir = Path(output_dir)
        self.output_dir.mkdir(parents=True, exist_ok=True)

    def generate_line_chart(self, data: dict, title: str, filename: str) -> str:
        """生成折线图"""
        fig = go.Figure()

        for i, (name, values) in enumerate(data.get('series', {}).items()):
            fig.add_trace(go.Scatter(
                x=data.get('x_labels', list(range(len(values)))),
                y=values,
                mode='lines+markers',
                name=name,
                line=dict(color=CHART_COLORS[i % len(CHART_COLORS)], width=2),
                marker=dict(size=6)
            ))

        fig.update_layout(
            title=dict(text=title, x=0.5, font=dict(size=16)),
            xaxis_title=data.get('x_title', ''),
            yaxis_title=data.get('y_title', ''),
            template='plotly_white',
            legend=dict(orientation='h', yanchor='bottom', y=1.02, xanchor='right', x=1),
            margin=dict(l=60, r=40, t=80, b=60)
        )

        output_path = self.output_dir / f"{filename}.html"
        fig.write_html(str(output_path))

        # 同时保存为图片
        img_path = self.output_dir / f"{filename}.png"
        fig.write_image(str(img_path), width=800, height=500)

        return str(output_path)

    def generate_bar_chart(self, data: dict, title: str, filename: str) -> str:
        """生成柱状图"""
        fig = go.Figure()

        x_labels = data.get('x_labels', [])

        for i, (name, values) in enumerate(data.get('series', {}).items()):
            fig.add_trace(go.Bar(
                x=x_labels,
                y=values,
                name=name,
                marker_color=CHART_COLORS[i % len(CHART_COLORS)]
            ))

        fig.update_layout(
            title=dict(text=title, x=0.5, font=dict(size=16)),
            xaxis_title=data.get('x_title', ''),
            yaxis_title=data.get('y_title', ''),
            template='plotly_white',
            barmode='group',
            legend=dict(orientation='h', yanchor='bottom', y=1.02, xanchor='right', x=1),
            margin=dict(l=60, r=40, t=80, b=60)
        )

        output_path = self.output_dir / f"{filename}.html"
        fig.write_html(str(output_path))

        img_path = self.output_dir / f"{filename}.png"
        fig.write_image(str(img_path), width=800, height=500)

        return str(output_path)

    def generate_pie_chart(self, data: dict, title: str, filename: str) -> str:
        """生成饼图"""
        fig = go.Figure(data=[go.Pie(
            labels=data.get('labels', []),
            values=data.get('values', []),
            hole=0.4,  # 环形图
            marker=dict(colors=CHART_COLORS[:len(data.get('labels', []))]),
            textinfo='label+percent',
            textposition='outside'
        )])

        fig.update_layout(
            title=dict(text=title, x=0.5, font=dict(size=16)),
            template='plotly_white',
            showlegend=True,
            legend=dict(orientation='h', yanchor='bottom', y=-0.1, xanchor='center', x=0.5),
            margin=dict(l=40, r=40, t=80, b=80)
        )

        output_path = self.output_dir / f"{filename}.html"
        fig.write_html(str(output_path))

        img_path = self.output_dir / f"{filename}.png"
        fig.write_image(str(img_path), width=600, height=500)

        return str(output_path)

    def generate_scatter_chart(self, data: dict, title: str, filename: str) -> str:
        """生成散点图"""
        fig = go.Figure()

        fig.add_trace(go.Scatter(
            x=data.get('x', []),
            y=data.get('y', []),
            mode='markers',
            marker=dict(
                size=10,
                color=CHART_COLORS[0],
                opacity=0.7
            ),
            text=data.get('labels', None),
            hovertemplate='%{text}<br>X: %{x}<br>Y: %{y}<extra></extra>'
        ))

        fig.update_layout(
            title=dict(text=title, x=0.5, font=dict(size=16)),
            xaxis_title=data.get('x_title', 'X'),
            yaxis_title=data.get('y_title', 'Y'),
            template='plotly_white',
            margin=dict(l=60, r=40, t=80, b=60)
        )

        output_path = self.output_dir / f"{filename}.html"
        fig.write_html(str(output_path))

        img_path = self.output_dir / f"{filename}.png"
        fig.write_image(str(img_path), width=800, height=500)

        return str(output_path)

    def generate_area_chart(self, data: dict, title: str, filename: str) -> str:
        """生成面积图"""
        fig = go.Figure()

        for i, (name, values) in enumerate(data.get('series', {}).items()):
            fig.add_trace(go.Scatter(
                x=data.get('x_labels', list(range(len(values)))),
                y=values,
                mode='lines',
                name=name,
                fill='tonexty' if i > 0 else 'tozeroy',
                line=dict(color=CHART_COLORS[i % len(CHART_COLORS)], width=1),
            ))

        fig.update_layout(
            title=dict(text=title, x=0.5, font=dict(size=16)),
            xaxis_title=data.get('x_title', ''),
            yaxis_title=data.get('y_title', ''),
            template='plotly_white',
            legend=dict(orientation='h', yanchor='bottom', y=1.02, xanchor='right', x=1),
            margin=dict(l=60, r=40, t=80, b=60)
        )

        output_path = self.output_dir / f"{filename}.html"
        fig.write_html(str(output_path))

        img_path = self.output_dir / f"{filename}.png"
        fig.write_image(str(img_path), width=800, height=500)

        return str(output_path)

    def generate_chart(self, chart_type: str, data: dict, title: str, filename: str) -> str:
        """根据类型生成图表"""
        generators = {
            'line': self.generate_line_chart,
            'bar': self.generate_bar_chart,
            'pie': self.generate_pie_chart,
            'scatter': self.generate_scatter_chart,
            'area': self.generate_area_chart
        }

        generator = generators.get(chart_type)
        if generator:
            return generator(data, title, filename)
        else:
            raise ValueError(f"不支持的图表类型: {chart_type}")

    def generate_from_conclusions(self, conclusions: list) -> list:
        """根据结论列表生成所有图表"""
        chart_paths = []

        for conclusion in conclusions:
            if conclusion.get('chart_type') and conclusion.get('chart_type') != 'none':
                chart_data = conclusion.get('chart_data', {})
                if chart_data:
                    path = self.generate_chart(
                        chart_type=conclusion['chart_type'],
                        data=chart_data,
                        title=conclusion.get('title', ''),
                        filename=f"chart_{conclusion.get('id', 'unknown')}"
                    )
                    chart_paths.append({
                        'id': conclusion.get('id'),
                        'path': path,
                        'type': conclusion['chart_type']
                    })

        return chart_paths


def main():
    """示例：生成测试图表"""
    generator = ChartGenerator()

    # 测试折线图
    line_data = {
        'x_labels': ['1月', '2月', '3月', '4月', '5月', '6月'],
        'series': {
            '销售额': [120, 150, 180, 220, 200, 250],
            '目标': [150, 150, 180, 200, 200, 220]
        },
        'x_title': '月份',
        'y_title': '金额（万元）'
    }
    generator.generate_line_chart(line_data, '月度销售趋势', 'test_line')

    # 测试柱状图
    bar_data = {
        'x_labels': ['产品A', '产品B', '产品C', '产品D'],
        'series': {
            '2023年': [100, 80, 120, 90],
            '2024年': [120, 95, 110, 100]
        },
        'x_title': '产品',
        'y_title': '销量'
    }
    generator.generate_bar_chart(bar_data, '产品销量对比', 'test_bar')

    # 测试饼图
    pie_data = {
        'labels': ['华东', '华南', '华北', '西部', '其他'],
        'values': [35, 25, 20, 15, 5]
    }
    generator.generate_pie_chart(pie_data, '区域销售占比', 'test_pie')

    print("测试图表生成完成！")


if __name__ == '__main__':
    main()

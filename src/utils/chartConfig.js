// 图表颜色方案
export const CHART_COLORS = [
  '#2563EB', // 主蓝色
  '#10B981', // 绿色
  '#F59E0B', // 橙色
  '#8B5CF6', // 紫色
  '#EC4899', // 粉色
  '#06B6D4', // 青色
  '#EF4444', // 红色
]

// 默认图表配置
export const defaultChartConfig = {
  margin: { top: 5, right: 20, left: 10, bottom: 5 },
  animationDuration: 300,
  gridStrokeDasharray: '3 3',
  gridStroke: '#E5E7EB',
  axisStroke: '#6B7280',
  axisFontSize: 12,
}

// Tooltip 样式
export const tooltipStyle = {
  backgroundColor: '#fff',
  border: '1px solid #E5E7EB',
  borderRadius: '8px',
  boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
}

// 格式化数字
export function formatNumber(num) {
  if (num >= 10000) {
    return (num / 10000).toFixed(1) + '万'
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k'
  }
  return num.toString()
}

// 格式化百分比
export function formatPercent(num) {
  return (num * 100).toFixed(1) + '%'
}

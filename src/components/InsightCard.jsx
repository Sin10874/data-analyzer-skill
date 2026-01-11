import DataSourceBadge from './DataSourceBadge'
import ChartContainer from './ChartContainer'

const IMPORTANCE_LABELS = {
  high: '关键',
  medium: '重要',
  low: '一般'
}

/**
 * 解析数据支撑文本，将其拆分为结构化的列表项
 */
function parseDataSupport(text) {
  if (!text) return []

  // 尝试多种分隔模式
  let items = []

  // 1. 先按换行符分割
  if (text.includes('\n')) {
    items = text.split('\n').map(s => s.trim()).filter(Boolean)
  }
  // 2. 按 " - " 分隔（常见于列表格式）
  else if (text.includes(' - ') && text.split(' - ').length > 2) {
    // 保留第一个 "-" 前的内容作为第一项（如果有的话）
    const parts = text.split(' - ')
    items = parts.map(s => s.trim()).filter(Boolean)
  }
  // 3. 按中文分号分隔
  else if (text.includes('；')) {
    items = text.split('；').map(s => s.trim()).filter(Boolean)
  }
  // 4. 按英文分号分隔
  else if (text.includes(';')) {
    items = text.split(';').map(s => s.trim()).filter(Boolean)
  }
  // 5. 如果没有明显分隔符，检查是否有多个数据点（通过数字+单位模式）
  else {
    // 匹配类似 "指标: 数值" 或 "指标：数值" 的模式
    const dataPointPattern = /([^:：,，]+[:：]\s*[\d.]+%?[^,，]*)/g
    const matches = text.match(dataPointPattern)
    if (matches && matches.length > 1) {
      items = matches.map(s => s.trim())
    }
  }

  // 如果解析出的项目太少，返回空数组（将使用原始文本显示）
  if (items.length < 2) {
    return []
  }

  return items
}

function InsightCard({ conclusion, index = 0 }) {
  const {
    title,
    description,
    data_support,
    source_files,
    importance = 'medium',
    chart_type,
    chart_data
  } = conclusion

  return (
    <article
      className="
        relative
        bg-[var(--bg-card)]
        border border-[var(--border-subtle)]
        transition-all duration-300
        hover:border-[var(--border-medium)]
        opacity-0 animate-fade-in-up
      "
      style={{ animationDelay: `${0.15 + index * 0.1}s` }}
    >
      <div className="p-6 lg:p-8">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-4">
          {/* Index number */}
          <span className="font-mono text-xs text-[var(--text-muted)] mt-1">
            {String(index + 1).padStart(2, '0')}
          </span>

          {/* Importance label - minimal */}
          <span className="font-mono text-[10px] text-[var(--text-muted)] uppercase tracking-wider">
            {IMPORTANCE_LABELS[importance]}
          </span>
        </div>

        {/* Title */}
        <h3 className="font-display text-xl lg:text-2xl font-normal text-[var(--text-primary)] leading-snug mb-4">
          {title}
        </h3>

        {/* Description */}
        <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-6">
          {description}
        </p>

        {/* Data Support */}
        {data_support && (
          <div className="mb-6 py-4 border-y border-[var(--border-subtle)]">
            <span className="font-mono text-[10px] text-[var(--text-muted)] uppercase tracking-wider block mb-3">
              数据支撑
            </span>
            {(() => {
              const items = parseDataSupport(data_support)
              if (items.length > 0) {
                return (
                  <ul className="space-y-2">
                    {items.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-sm text-[var(--text-primary)]"
                      >
                        <span className="text-[var(--accent-warm)] mt-0.5 flex-shrink-0">•</span>
                        <span className="font-mono leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                )
              }
              return (
                <p className="text-[var(--text-primary)] text-sm font-mono leading-relaxed">
                  {data_support}
                </p>
              )
            })()}
          </div>
        )}

        {/* Data Sources */}
        <DataSourceBadge files={source_files} />

        {/* Chart */}
        {chart_type && chart_type !== 'none' && chart_data && (
          <div className="mt-6">
            <ChartContainer type={chart_type} data={chart_data} />
          </div>
        )}
      </div>
    </article>
  )
}

export default InsightCard

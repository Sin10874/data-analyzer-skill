import {
  LineChart, Line,
  BarChart, Bar,
  PieChart, Pie, Cell,
  ScatterChart, Scatter,
  AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts'

// Warm, earthy color palette
const CHART_COLORS = [
  '#2d5a4a', // forest green
  '#c45c3c', // terracotta
  '#d4a853', // gold
  '#8ba888', // sage
  '#a0522d', // rust
  '#6b8e7d', // muted green
  '#d98a5c', // warm orange
]

// Custom tooltip component with warm styling
const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[var(--bg-card)] border border-[var(--border-medium)] rounded-xl px-4 py-3 shadow-editorial">
        <p className="text-[var(--text-primary)] font-display font-semibold text-sm mb-2">{label}</p>
        {payload.map((entry, index) => (
          <div key={index} className="flex items-center gap-2 text-xs">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-[var(--text-secondary)]">{entry.name}:</span>
            <span className="text-[var(--text-primary)] font-mono font-semibold">
              {typeof entry.value === 'number' ? entry.value.toLocaleString() : entry.value}
            </span>
          </div>
        ))}
      </div>
    )
  }
  return null
}

function ChartContainer({ type, data }) {
  if (!data) return null

  const axisStyle = {
    tick: { fontSize: 11, fill: '#8c8377' },
    stroke: 'rgba(61, 54, 48, 0.08)',
  }

  const gridStyle = {
    strokeDasharray: '4 4',
    stroke: 'rgba(61, 54, 48, 0.08)',
    strokeOpacity: 0.8,
  }

  const renderChart = () => {
    switch (type) {
      case 'line':
        return renderLineChart()
      case 'bar':
        return renderBarChart()
      case 'pie':
        return renderPieChart()
      case 'scatter':
        return renderScatterChart()
      case 'area':
        return renderAreaChart()
      default:
        return <p className="text-[var(--text-muted)] text-sm">Unsupported chart type: {type}</p>
    }
  }

  const renderLineChart = () => {
    let chartData = []
    let seriesKeys = []

    if (data.labels && data.datasets) {
      // New format: { labels: [...], datasets: [{ label, data }] }
      chartData = data.labels.map((label, i) => {
        const point = { name: label }
        data.datasets.forEach(dataset => {
          point[dataset.label] = dataset.data[i]
        })
        return point
      })
      seriesKeys = data.datasets.map(d => d.label)
    } else if (data.x_labels && data.series) {
      // Old format: { x_labels, series }
      chartData = data.x_labels.map((label, i) => {
        const point = { name: label }
        Object.entries(data.series).forEach(([key, values]) => {
          point[key] = values[i]
        })
        return point
      })
      seriesKeys = Object.keys(data.series)
    }

    return (
      <ResponsiveContainer width="100%" height={280}>
        <LineChart data={chartData} margin={{ top: 20, right: 20, left: 0, bottom: 10 }}>
          <defs>
            {seriesKeys.map((key, i) => (
              <linearGradient key={key} id={`line-gradient-${i}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={CHART_COLORS[i % CHART_COLORS.length]} stopOpacity={0.2}/>
                <stop offset="100%" stopColor={CHART_COLORS[i % CHART_COLORS.length]} stopOpacity={0}/>
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid {...gridStyle} vertical={false} />
          <XAxis dataKey="name" {...axisStyle} axisLine={false} tickLine={false} dy={10} />
          <YAxis {...axisStyle} axisLine={false} tickLine={false} dx={-5} />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ paddingTop: 20 }}
            formatter={(value) => <span className="text-[var(--text-secondary)] text-xs font-medium">{value}</span>}
          />
          {seriesKeys.map((key, i) => (
            <Line
              key={key}
              type="monotone"
              dataKey={key}
              stroke={CHART_COLORS[i % CHART_COLORS.length]}
              strokeWidth={2.5}
              dot={{ r: 4, fill: '#ffffff', strokeWidth: 2, stroke: CHART_COLORS[i % CHART_COLORS.length] }}
              activeDot={{ r: 6, strokeWidth: 0, fill: CHART_COLORS[i % CHART_COLORS.length] }}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    )
  }

  const renderBarChart = () => {
    // Support formats:
    // 1. { labels: [...], datasets: [{ label, data }] } - Chart.js style
    // 2. { xKey, yKey, data: [...] } - New format
    // 3. { x_labels, series } - Old format
    let chartData = []
    let seriesKeys = []

    const xKey = data.xKey || 'name'

    if (data.labels && data.datasets) {
      // Chart.js style format
      chartData = data.labels.map((label, i) => {
        const point = { name: label }
        data.datasets.forEach(dataset => {
          point[dataset.label] = dataset.data[i]
        })
        return point
      })
      seriesKeys = data.datasets.map(d => d.label)
    } else if (data.data && Array.isArray(data.data)) {
      // New format
      chartData = data.data
      const yKey = data.yKey || 'value'
      seriesKeys = [yKey]
    } else if (data.x_labels && data.series) {
      // Old format
      chartData = data.x_labels.map((label, i) => {
        const point = { name: label }
        Object.entries(data.series).forEach(([key, values]) => {
          point[key] = values[i]
        })
        return point
      })
      seriesKeys = Object.keys(data.series)
    }

    // Calculate if we need angled labels based on data length
    const needsAngledLabels = chartData.length > 4

    return (
      <ResponsiveContainer width="100%" height={needsAngledLabels ? 320 : 280}>
        <BarChart data={chartData} margin={{ top: 20, right: 20, left: 0, bottom: needsAngledLabels ? 60 : 10 }} barGap={6}>
          <defs>
            {seriesKeys.map((key, i) => (
              <linearGradient key={key} id={`bar-gradient-${i}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={CHART_COLORS[i % CHART_COLORS.length]} stopOpacity={1}/>
                <stop offset="100%" stopColor={CHART_COLORS[i % CHART_COLORS.length]} stopOpacity={0.7}/>
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid {...gridStyle} vertical={false} />
          <XAxis
            dataKey={xKey}
            {...axisStyle}
            axisLine={false}
            tickLine={false}
            interval={0}
            angle={needsAngledLabels ? -35 : 0}
            textAnchor={needsAngledLabels ? 'end' : 'middle'}
            dy={needsAngledLabels ? 5 : 10}
            height={needsAngledLabels ? 80 : 30}
          />
          <YAxis {...axisStyle} axisLine={false} tickLine={false} dx={-5} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(61, 54, 48, 0.04)' }} />
          {seriesKeys.length > 1 && (
            <Legend
              wrapperStyle={{ paddingTop: 20 }}
              formatter={(value) => <span className="text-[var(--text-secondary)] text-xs font-medium">{value}</span>}
            />
          )}
          {seriesKeys.map((key, i) => (
            <Bar
              key={key}
              dataKey={key}
              fill={`url(#bar-gradient-${i})`}
              radius={[6, 6, 0, 0]}
              maxBarSize={55}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    )
  }

  const renderPieChart = () => {
    // Support formats:
    // 1. { labels: [...], datasets: [{ data }] } - Chart.js style
    // 2. { nameKey, valueKey, data: [...] } - New format
    // 3. { labels, values } - Old format
    let chartData = []

    if (data.labels && data.datasets) {
      // Chart.js style format
      chartData = data.labels.map((label, i) => ({
        name: label,
        value: data.datasets[0].data[i]
      }))
    } else if (data.data && Array.isArray(data.data)) {
      // New format
      const nameKey = data.nameKey || 'name'
      const valueKey = data.valueKey || 'value'
      chartData = data.data.map(item => ({
        name: item[nameKey],
        value: item[valueKey]
      }))
    } else if (data.labels && data.values) {
      // Old format
      chartData = data.labels.map((label, i) => ({
        name: label,
        value: data.values[i]
      }))
    }

    return (
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <defs>
            {chartData.map((_, i) => (
              <linearGradient key={i} id={`pie-gradient-${i}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor={CHART_COLORS[i % CHART_COLORS.length]} stopOpacity={1}/>
                <stop offset="100%" stopColor={CHART_COLORS[i % CHART_COLORS.length]} stopOpacity={0.75}/>
              </linearGradient>
            ))}
          </defs>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={95}
            paddingAngle={3}
            dataKey="value"
            label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            labelLine={{ stroke: '#8c8377', strokeWidth: 1 }}
          >
            {chartData.map((_, index) => (
              <Cell
                key={`cell-${index}`}
                fill={`url(#pie-gradient-${index})`}
                stroke="#ffffff"
                strokeWidth={2}
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>
    )
  }

  const renderScatterChart = () => {
    const chartData = data.x?.map((x, i) => ({
      x,
      y: data.y[i],
      name: data.labels?.[i] || `Point ${i + 1}`
    })) || []

    return (
      <ResponsiveContainer width="100%" height={280}>
        <ScatterChart margin={{ top: 20, right: 20, left: 0, bottom: 10 }}>
          <defs>
            <radialGradient id="scatter-gradient" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={CHART_COLORS[0]} stopOpacity={1}/>
              <stop offset="100%" stopColor={CHART_COLORS[0]} stopOpacity={0.7}/>
            </radialGradient>
          </defs>
          <CartesianGrid {...gridStyle} />
          <XAxis
            type="number"
            dataKey="x"
            name={data.x_title || 'X'}
            {...axisStyle}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            type="number"
            dataKey="y"
            name={data.y_title || 'Y'}
            {...axisStyle}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            content={<CustomTooltip />}
            cursor={{ strokeDasharray: '3 3', stroke: '#8c8377' }}
          />
          <Scatter name="Data Points" data={chartData} fill="url(#scatter-gradient)">
            {chartData.map((_, index) => (
              <Cell
                key={`cell-${index}`}
                fill={CHART_COLORS[0]}
                r={10}
              />
            ))}
          </Scatter>
        </ScatterChart>
      </ResponsiveContainer>
    )
  }

  const renderAreaChart = () => {
    let chartData = []
    let seriesKeys = []

    if (data.labels && data.datasets) {
      // Chart.js style format
      chartData = data.labels.map((label, i) => {
        const point = { name: label }
        data.datasets.forEach(dataset => {
          point[dataset.label] = dataset.data[i]
        })
        return point
      })
      seriesKeys = data.datasets.map(d => d.label)
    } else if (data.x_labels && data.series) {
      // Old format
      chartData = data.x_labels.map((label, i) => {
        const point = { name: label }
        Object.entries(data.series).forEach(([key, values]) => {
          point[key] = values[i]
        })
        return point
      })
      seriesKeys = Object.keys(data.series)
    }

    return (
      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={chartData} margin={{ top: 20, right: 20, left: 0, bottom: 10 }}>
          <defs>
            {seriesKeys.map((key, i) => (
              <linearGradient key={key} id={`area-gradient-${i}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={CHART_COLORS[i % CHART_COLORS.length]} stopOpacity={0.35}/>
                <stop offset="100%" stopColor={CHART_COLORS[i % CHART_COLORS.length]} stopOpacity={0.05}/>
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid {...gridStyle} vertical={false} />
          <XAxis dataKey="name" {...axisStyle} axisLine={false} tickLine={false} dy={10} />
          <YAxis {...axisStyle} axisLine={false} tickLine={false} dx={-5} />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ paddingTop: 20 }}
            formatter={(value) => <span className="text-[var(--text-secondary)] text-xs font-medium">{value}</span>}
          />
          {seriesKeys.map((key, i) => (
            <Area
              key={key}
              type="monotone"
              dataKey={key}
              stroke={CHART_COLORS[i % CHART_COLORS.length]}
              strokeWidth={2}
              fill={`url(#area-gradient-${i})`}
            />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    )
  }

  return (
    <div className="mt-6 pt-6 border-t border-[var(--border-subtle)]">
      <div className="bg-[var(--bg-secondary)]/50 rounded-xl p-4 -mx-2 chart-container-wrapper" style={{ minHeight: '300px' }}>
        {renderChart()}
      </div>
    </div>
  )
}

export default ChartContainer

import { useState, useEffect, useRef } from 'react'
import { useParams, Link } from 'react-router-dom'
import Header from '../components/Header'
import InsightCard from '../components/InsightCard'
import ExportButton from '../components/ExportButton'
import { exportToPDF, generateFilename } from '../utils/pdfExporter'

// Sample data (fallback when no report is found)
const SAMPLE_REPORT = {
  meta: {
    title: 'Sales Data Analysis Report',
    generated_at: new Date().toISOString(),
    version: '1.0'
  },
  summary: {
    overall: 'Based on comprehensive analysis of sales data and user research reports, Q3 sales decline was primarily driven by the Eastern region. A strong correlation exists between user satisfaction and repeat purchase rates. Recommendations: 1) Focus on improving service quality in Eastern region; 2) Enhance satisfaction management to boost repeat purchases; 3) Accelerate online channel development.',
    total_conclusions: 5,
    high_importance_count: 2,
    source_files: ['Sales_Data.xlsx', 'User_Research.pdf']
  },
  conclusions: [
    {
      id: 1,
      title: 'Q3 Sales Declined 23% Quarter-over-Quarter',
      description: 'Q3 sales reached 8.5M, down 23% from Q2\'s 11M. The Eastern region was the primary driver, declining 35% and requiring immediate attention.',
      data_support: 'Q2: 11M → Q3: 8.5M, decline of 2.5M',
      source_files: ['Sales_Data.xlsx'],
      importance: 'high',
      chart_type: 'line',
      chart_data: {
        x_labels: ['Q1', 'Q2', 'Q3', 'Q4'],
        series: {
          'Actual': [980, 1100, 850, null],
          'Target': [1000, 1000, 1000, 1000]
        }
      }
    },
    {
      id: 2,
      title: 'Strong Correlation: Satisfaction & Repeat Purchases',
      description: 'Cross-analysis reveals that for every 10-point increase in satisfaction, repeat purchase rate rises 8% on average. Users with satisfaction below 60 have only 12% repeat rate, while those above 80 reach 45%.',
      data_support: 'Correlation coefficient r=0.82, P<0.01',
      source_files: ['User_Research.pdf', 'Sales_Data.xlsx'],
      importance: 'high',
      chart_type: 'scatter',
      chart_data: {
        x: [45, 52, 58, 65, 72, 78, 85, 90],
        y: [8, 12, 18, 25, 32, 38, 45, 52],
        labels: ['Group 1', 'Group 2', 'Group 3', 'Group 4', 'Group 5', 'Group 6', 'Group 7', 'Group 8'],
        x_title: 'Satisfaction Score',
        y_title: 'Repeat Rate (%)'
      }
    },
    {
      id: 3,
      title: 'Eastern Region Accounts for 42% of Total Sales',
      description: 'Regional distribution shows Eastern region contributing the largest share (42%), followed by Southern (28%) and Northern (18%). Western and other regions combined account for only 12%.',
      data_support: 'East 42%, South 28%, North 18%, West 8%, Other 4%',
      source_files: ['Sales_Data.xlsx'],
      importance: 'medium',
      chart_type: 'pie',
      chart_data: {
        labels: ['East', 'South', 'North', 'West', 'Other'],
        values: [42, 28, 18, 8, 4]
      }
    },
    {
      id: 4,
      title: 'Online Channel Growth Outpaces Offline',
      description: 'Online channels grew 35% year-over-year while offline grew only 8%. Online share increased from 25% last year to 38% this year, indicating significant channel structure shift.',
      data_support: 'Online YoY +35%, Offline YoY +8%',
      source_files: ['Sales_Data.xlsx'],
      importance: 'medium',
      chart_type: 'bar',
      chart_data: {
        x_labels: ['Online', 'Offline'],
        series: {
          'Last Year': [250, 750],
          'This Year': [338, 810]
        }
      }
    },
    {
      id: 5,
      title: 'Customer Acquisition Cost Up 18%',
      description: 'This year\'s customer acquisition cost (CAC) reached $180/person, up 18% from last year\'s $152. Primary drivers are increased competition and rising advertising costs.',
      data_support: 'CAC: $152 → $180, increase of 18%',
      source_files: ['Sales_Data.xlsx'],
      importance: 'low',
      chart_type: 'bar',
      chart_data: {
        x_labels: ['2023', '2024'],
        series: {
          'CAC ($)': [152, 180]
        }
      }
    }
  ]
}

function Report() {
  const { reportId } = useParams()
  const [report, setReport] = useState(null)
  const [loading, setLoading] = useState(true)
  const reportRef = useRef(null)

  const handleExportPDF = async () => {
    const filename = generateFilename(report?.meta?.title?.slice(0, 20) || 'report')
    await exportToPDF(reportRef.current, filename)
  }

  useEffect(() => {
    loadReport()
  }, [reportId])

  const loadReport = async () => {
    setLoading(true)
    try {
      // First, try to load the reports index to find the filename
      let filename = 'report.json'

      if (reportId) {
        try {
          const indexResponse = await fetch('/outputs/reports/reports-index.json')
          if (indexResponse.ok) {
            const indexData = await indexResponse.json()
            const reportEntry = indexData.reports?.find(r => r.id === reportId)
            if (reportEntry?.filename) {
              filename = reportEntry.filename
            }
          }
        } catch (e) {
          console.log('Could not load index, using default filename')
        }
      }

      // Load the actual report
      const response = await fetch(`/outputs/reports/${filename}`)
      if (response.ok) {
        const data = await response.json()
        setReport(data)
      } else {
        setReport(SAMPLE_REPORT)
      }
    } catch (err) {
      console.log('Using sample data:', err)
      setReport(SAMPLE_REPORT)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--bg-primary)] flex items-center justify-center">
        <div className="text-center">
          <div className="relative w-16 h-16 mx-auto">
            <div className="absolute inset-0 rounded-full border-2 border-[var(--border-subtle)]" />
            <div className="absolute inset-0 rounded-full border-2 border-[var(--accent-forest)] border-t-transparent animate-spin" />
          </div>
          <p className="mt-6 text-[var(--text-secondary)] text-sm font-medium">加载报告中...</p>
        </div>
      </div>
    )
  }

  if (!report) {
    return (
      <div className="min-h-screen bg-[var(--bg-primary)] flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-[var(--bg-card)] flex items-center justify-center border border-[var(--border-subtle)] shadow-editorial">
            <svg className="w-10 h-10 text-[var(--text-muted)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <p className="text-[var(--text-secondary)] font-display text-xl mb-4">暂无报告数据</p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-4 py-2 bg-[var(--accent-forest)] text-white rounded-lg hover:bg-[var(--accent-forest)]/90 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            返回存档
          </Link>
        </div>
      </div>
    )
  }

  const formatDate = (isoString) => {
    try {
      return new Date(isoString).toLocaleString('zh-CN', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    } catch {
      return isoString
    }
  }

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] relative">
      {/* Subtle background pattern */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 dot-pattern opacity-40" />
        {/* Warm gradient accents */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-radial from-[var(--accent-gold)]/5 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-radial from-[var(--accent-forest)]/5 via-transparent to-transparent" />
      </div>

      <Header title={report.meta?.title} />

      <main ref={reportRef} className="relative max-w-6xl mx-auto px-6 lg:px-8 pt-32 pb-24">
        {/* Breadcrumb & Back Navigation */}
        <nav className="mb-8 opacity-0 animate-fade-in-up flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="group inline-flex items-center gap-2 px-4 py-2 bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-full text-sm text-[var(--text-secondary)] hover:text-[var(--accent-forest)] hover:border-[var(--accent-forest)]/30 transition-all duration-300 shadow-sm"
            >
              <svg
                className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform duration-300"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span>存档</span>
            </Link>

            <span className="text-[var(--text-muted)]">/</span>

            <span className="text-sm text-[var(--text-primary)] font-medium truncate max-w-[300px]">
              {report.meta?.title || '报告'}
            </span>
          </div>

          <ExportButton onClick={handleExportPDF} />
        </nav>

        {/* Hero Section - Executive Summary */}
        <section className="mb-20 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          {/* Section label */}
          <div className="flex items-center gap-4 mb-8">
            <span className="text-[11px] font-bold text-[var(--accent-terracotta)] uppercase tracking-[0.2em]">
              摘要概览
            </span>
            <div className="flex-1 h-px bg-gradient-to-r from-[var(--accent-terracotta)]/30 to-transparent" />
          </div>

          <div className="relative">
            {/* Main summary card */}
            <div className="relative bg-[var(--bg-card)] rounded-3xl border border-[var(--border-subtle)] shadow-editorial overflow-hidden">
              {/* Paper texture */}
              <div className="absolute inset-0 paper-texture" />

              {/* Decorative top border */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--accent-forest)] via-[var(--accent-gold)] to-[var(--accent-terracotta)]" />

              <div className="relative p-8 lg:p-12">
                {/* Stats row */}
                <div className="flex flex-wrap gap-8 mb-10">
                  {/* Total Conclusions */}
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-[var(--accent-forest)]/10 flex items-center justify-center">
                      <svg className="w-7 h-7 text-[var(--accent-forest)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-display text-4xl font-bold text-[var(--text-primary)]">
                        {report.summary?.total_conclusions || 0}
                      </p>
                      <p className="text-xs text-[var(--text-tertiary)] font-semibold uppercase tracking-wider mt-1">
                        核心发现
                      </p>
                    </div>
                  </div>

                  {/* High Priority */}
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-[var(--accent-terracotta)]/10 flex items-center justify-center">
                      <svg className="w-7 h-7 text-[var(--accent-terracotta)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-display text-4xl font-bold text-[var(--text-primary)]">
                        {report.summary?.high_importance_count || 0}
                      </p>
                      <p className="text-xs text-[var(--text-tertiary)] font-semibold uppercase tracking-wider mt-1">
                        关键项
                      </p>
                    </div>
                  </div>

                  {/* Data Sources */}
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-[var(--accent-gold)]/10 flex items-center justify-center">
                      <svg className="w-7 h-7 text-[var(--accent-gold)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-display text-4xl font-bold text-[var(--text-primary)]">
                        {report.summary?.source_files?.length || 0}
                      </p>
                      <p className="text-xs text-[var(--text-tertiary)] font-semibold uppercase tracking-wider mt-1">
                        数据源
                      </p>
                    </div>
                  </div>
                </div>

                {/* Divider */}
                <div className="divider-ornament mb-8">
                  <svg className="w-6 h-6 text-[var(--accent-gold)]" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L9.5 8.5 3 9.5l5 4.5-1.5 6.5 5.5-3.5 5.5 3.5-1.5-6.5 5-4.5-6.5-1z"/>
                  </svg>
                </div>

                {/* Summary text */}
                <p className="text-[var(--text-primary)] text-xl lg:text-2xl leading-relaxed font-display">
                  {report.summary?.overall}
                </p>

                {/* Source files */}
                <div className="mt-10 pt-8 border-t border-[var(--border-subtle)]">
                  <p className="text-xs text-[var(--text-muted)] font-bold uppercase tracking-wider mb-3">
                    数据来源
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {report.summary?.source_files?.map((file, i) => (
                      <span
                        key={i}
                        className="px-4 py-2 bg-[var(--bg-secondary)] rounded-full text-sm text-[var(--text-secondary)] font-medium border border-[var(--border-subtle)]"
                      >
                        {file}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section Title */}
        <section className="mb-10 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
          <div className="flex items-center gap-4">
            <span className="text-[11px] font-bold text-[var(--accent-forest)] uppercase tracking-[0.2em]">
              详细发现
            </span>
            <div className="flex-1 h-px bg-gradient-to-r from-[var(--accent-forest)]/30 to-transparent" />
          </div>
          <h2 className="mt-4 font-display text-3xl lg:text-4xl font-bold text-[var(--text-primary)]">
            关键洞察
          </h2>
          <p className="mt-2 text-[var(--text-tertiary)] text-base">
            从数据分析中提取的关键发现，按重要性排序
          </p>
        </section>

        {/* Insight Cards Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {report.conclusions?.map((conclusion, index) => (
            <InsightCard
              key={conclusion.id}
              conclusion={conclusion}
              index={index}
            />
          ))}
        </section>

        {/* Roadmap Section (New format with short/mid/long term) */}
        {report.roadmap && (
          <section className="mt-20 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            {/* Section Title */}
            <div className="mb-10">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-[11px] font-bold text-[var(--accent-terracotta)] uppercase tracking-[0.2em]">
                  运营路线图
                </span>
                <div className="flex-1 h-px bg-gradient-to-r from-[var(--accent-terracotta)]/30 to-transparent" />
              </div>
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-[var(--text-primary)]">
                执行计划
              </h2>
              <p className="mt-2 text-[var(--text-tertiary)] text-base">
                基于数据洞察的社群运营 Todo 与路线规划
              </p>
            </div>

            {/* Roadmap Phases */}
            <div className="space-y-12">
              {/* Short Term */}
              {report.roadmap.short_term && (
                <div className="relative">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-[var(--accent-forest)]/10 flex items-center justify-center">
                      <svg className="w-7 h-7 text-[var(--accent-forest)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                        {report.roadmap.short_term.period}
                      </h3>
                      <p className="text-sm text-[var(--accent-forest)] font-semibold">{report.roadmap.short_term.theme}</p>
                    </div>
                  </div>

                  {/* Goals */}
                  <div className="mb-6 flex flex-wrap gap-2">
                    {report.roadmap.short_term.goals?.map((goal, i) => (
                      <span key={i} className="px-3 py-1.5 bg-[var(--accent-forest)]/10 text-[var(--accent-forest)] text-xs font-medium rounded-full">
                        {goal}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {report.roadmap.short_term.actions?.map((action, i) => (
                      <div key={i} className="bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-xl p-5 hover:shadow-lg transition-shadow">
                        <div className="flex items-start gap-3 mb-3">
                          <span className={`px-2 py-0.5 text-[10px] font-bold rounded ${action.priority === 'P0' ? 'bg-[var(--accent-terracotta)]/10 text-[var(--accent-terracotta)]' : 'bg-[var(--accent-gold)]/10 text-[var(--accent-gold)]'}`}>
                            {action.priority}
                          </span>
                          <span className="px-2 py-0.5 text-[10px] font-medium bg-[var(--bg-secondary)] text-[var(--text-muted)] rounded">
                            {action.category}
                          </span>
                        </div>
                        <h4 className="font-display text-lg font-semibold text-[var(--text-primary)] mb-2">{action.title}</h4>
                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{action.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Mid Term */}
              {report.roadmap.mid_term && (
                <div className="relative">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-[var(--accent-gold)]/10 flex items-center justify-center">
                      <svg className="w-7 h-7 text-[var(--accent-gold)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                        {report.roadmap.mid_term.period}
                      </h3>
                      <p className="text-sm text-[var(--accent-gold)] font-semibold">{report.roadmap.mid_term.theme}</p>
                    </div>
                  </div>

                  {/* Goals */}
                  <div className="mb-6 flex flex-wrap gap-2">
                    {report.roadmap.mid_term.goals?.map((goal, i) => (
                      <span key={i} className="px-3 py-1.5 bg-[var(--accent-gold)]/10 text-[var(--accent-gold)] text-xs font-medium rounded-full">
                        {goal}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {report.roadmap.mid_term.actions?.map((action, i) => (
                      <div key={i} className="bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-xl p-5 hover:shadow-lg transition-shadow">
                        <div className="flex items-start gap-3 mb-3">
                          <span className={`px-2 py-0.5 text-[10px] font-bold rounded ${action.priority === 'P0' ? 'bg-[var(--accent-terracotta)]/10 text-[var(--accent-terracotta)]' : 'bg-[var(--accent-gold)]/10 text-[var(--accent-gold)]'}`}>
                            {action.priority}
                          </span>
                          <span className="px-2 py-0.5 text-[10px] font-medium bg-[var(--bg-secondary)] text-[var(--text-muted)] rounded">
                            {action.category}
                          </span>
                        </div>
                        <h4 className="font-display text-lg font-semibold text-[var(--text-primary)] mb-2">{action.title}</h4>
                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{action.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Long Term */}
              {report.roadmap.long_term && (
                <div className="relative">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-2xl bg-[var(--accent-terracotta)]/10 flex items-center justify-center">
                      <svg className="w-7 h-7 text-[var(--accent-terracotta)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                        {report.roadmap.long_term.period}
                      </h3>
                      <p className="text-sm text-[var(--accent-terracotta)] font-semibold">{report.roadmap.long_term.theme}</p>
                    </div>
                  </div>

                  {/* Goals */}
                  <div className="mb-6 flex flex-wrap gap-2">
                    {report.roadmap.long_term.goals?.map((goal, i) => (
                      <span key={i} className="px-3 py-1.5 bg-[var(--accent-terracotta)]/10 text-[var(--accent-terracotta)] text-xs font-medium rounded-full">
                        {goal}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {report.roadmap.long_term.actions?.map((action, i) => (
                      <div key={i} className="bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-xl p-5 hover:shadow-lg transition-shadow">
                        <div className="flex items-start gap-3 mb-3">
                          <span className={`px-2 py-0.5 text-[10px] font-bold rounded ${action.priority === 'P0' ? 'bg-[var(--accent-terracotta)]/10 text-[var(--accent-terracotta)]' : action.priority === 'P1' ? 'bg-[var(--accent-gold)]/10 text-[var(--accent-gold)]' : 'bg-[var(--bg-secondary)] text-[var(--text-muted)]'}`}>
                            {action.priority}
                          </span>
                          <span className="px-2 py-0.5 text-[10px] font-medium bg-[var(--bg-secondary)] text-[var(--text-muted)] rounded">
                            {action.category}
                          </span>
                        </div>
                        <h4 className="font-display text-lg font-semibold text-[var(--text-primary)] mb-2">{action.title}</h4>
                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{action.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* Recommendations Section (Legacy format) */}
        {report.recommendations && report.recommendations.length > 0 && !report.roadmap && (
          <section className="mt-20 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            {/* Section Title */}
            <div className="mb-10">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-[11px] font-bold text-[var(--accent-terracotta)] uppercase tracking-[0.2em]">
                  行动建议
                </span>
                <div className="flex-1 h-px bg-gradient-to-r from-[var(--accent-terracotta)]/30 to-transparent" />
              </div>
              <h2 className="font-display text-3xl lg:text-4xl font-bold text-[var(--text-primary)]">
                优化方向
              </h2>
              <p className="mt-2 text-[var(--text-tertiary)] text-base">
                基于数据洞察的核心行动建议，按优先级排序
              </p>
            </div>

            {/* Recommendations Cards */}
            <div className="space-y-4">
              {report.recommendations.map((rec, index) => (
                <div
                  key={rec.id}
                  className="bg-[var(--bg-card)] border border-[var(--border-subtle)] rounded-2xl p-6 shadow-editorial hover:shadow-editorial-hover transition-shadow duration-300"
                >
                  <div className="flex items-start gap-4">
                    {/* Priority Badge */}
                    <div className={`
                      flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center font-mono text-sm font-bold
                      ${rec.priority === 'P0'
                        ? 'bg-[var(--accent-terracotta)]/10 text-[var(--accent-terracotta)]'
                        : 'bg-[var(--accent-gold)]/10 text-[var(--accent-gold)]'
                      }
                    `}>
                      {rec.priority}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display text-xl font-semibold text-[var(--text-primary)] mb-2">
                        {rec.title}
                      </h3>
                      <p className="text-[var(--text-secondary)] text-sm leading-relaxed">
                        {rec.description}
                      </p>
                    </div>

                    {/* Index */}
                    <div className="flex-shrink-0 font-mono text-xs text-[var(--text-muted)]">
                      {String(index + 1).padStart(2, '0')}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="relative border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
        <div className="max-w-6xl mx-auto px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            {/* Logo and brand */}
            <div className="flex items-center gap-4">
              <Link to="/" className="flex items-center gap-4 hover:opacity-80 transition-opacity">
                <div className="w-10 h-10 rounded-full bg-[var(--bg-card)] border border-[var(--border-subtle)] flex items-center justify-center shadow-sm">
                  <svg className="w-5 h-5 text-[var(--accent-forest)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">Data Dive</p>
                  <p className="text-xs text-[var(--text-muted)]">智能数据分析</p>
                </div>
              </Link>
            </div>

            {/* Metadata */}
            <div className="text-center md:text-right">
              <p className="text-sm text-[var(--text-secondary)]">
                生成时间：{formatDate(report.meta?.generated_at)}
              </p>
              <p className="text-xs text-[var(--text-muted)] mt-1">
                报告版本 {report.meta?.version || '1.0'}
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Report

const FILE_CONFIGS = {
  xlsx: {
    icon: (
      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm1 9h-2v2h2v2h-2v2h-2v-2H9v2H7v-2H5v-2h2v-2H5v-2h2V9h2v2h2V9h2v2zm-3 4h-2v-2h2v2zm5-8V3.5L18.5 9H14z"/>
      </svg>
    ),
    color: 'text-[var(--accent-forest)]',
    bg: 'bg-[var(--accent-forest)]/8',
    border: 'border-[var(--accent-forest)]/15'
  },
  pdf: {
    icon: (
      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm-1 9c.6 0 1 .4 1 1s-.4 1-1 1h-1v2H9v-6h3c.6 0 1 .4 1 1v1zm-2 0v2h1v-2h-1zM13 9V3.5L18.5 9H13z"/>
      </svg>
    ),
    color: 'text-[var(--accent-terracotta)]',
    bg: 'bg-[var(--accent-terracotta)]/8',
    border: 'border-[var(--accent-terracotta)]/15'
  },
  docx: {
    icon: (
      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm-1 2l5 5h-5V4zm-4 8l1.5 6h1l1-4 1 4h1L16 12h-1l-.75 4-.75-4h-1l-.75 4-.75-4H10z"/>
      </svg>
    ),
    color: 'text-blue-600',
    bg: 'bg-blue-500/8',
    border: 'border-blue-500/15'
  },
  csv: {
    icon: (
      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zM9 13H7v-2h2v2zm0 4H7v-2h2v2zm4-4h-2v-2h2v2zm0 4h-2v-2h2v2zm4-4h-2v-2h2v2zm0 4h-2v-2h2v2zm-4-9V3.5L18.5 9H13z"/>
      </svg>
    ),
    color: 'text-[var(--accent-gold)]',
    bg: 'bg-[var(--accent-gold)]/8',
    border: 'border-[var(--accent-gold)]/15'
  },
  default: {
    icon: (
      <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm-1 2l5 5h-5V4z"/>
      </svg>
    ),
    color: 'text-[var(--text-tertiary)]',
    bg: 'bg-[var(--bg-tertiary)]',
    border: 'border-[var(--border-subtle)]'
  }
}

function getFileConfig(filename) {
  const ext = filename.split('.').pop()?.toLowerCase()
  if (['xlsx', 'xls'].includes(ext)) return FILE_CONFIGS.xlsx
  if (ext === 'pdf') return FILE_CONFIGS.pdf
  if (['docx', 'doc'].includes(ext)) return FILE_CONFIGS.docx
  if (ext === 'csv') return FILE_CONFIGS.csv
  return FILE_CONFIGS.default
}

function DataSourceBadge({ files }) {
  if (!files || files.length === 0) return null

  return (
    <div className="flex flex-wrap gap-2">
      <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-wider self-center mr-1">
        Sources:
      </span>
      {files.map((file, index) => {
        const config = getFileConfig(file)
        return (
          <span
            key={index}
            className={`
              inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full
              text-xs font-medium
              ${config.color} ${config.bg}
              border ${config.border}
              transition-all duration-200
              hover:scale-[1.02]
            `}
          >
            {config.icon}
            <span>{file}</span>
          </span>
        )
      })}
    </div>
  )
}

export default DataSourceBadge

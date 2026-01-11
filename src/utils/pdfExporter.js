/**
 * 导出页面为 PDF - 使用浏览器打印功能
 * 这是最可靠的方案，兼容性好
 */
export async function exportToPDF(element, filename = 'report.pdf') {
  if (!element) {
    throw new Error('导出元素不存在')
  }

  console.log('准备导出 PDF...', filename)

  // 添加导出标记，触发打印样式
  document.body.classList.add('pdf-exporting')

  // 保存当前标题，设置为文件名（浏览器会用这个作为默认文件名）
  const originalTitle = document.title
  document.title = filename.replace('.pdf', '')

  // 等待样式生效
  await new Promise(resolve => setTimeout(resolve, 100))

  // 使用浏览器打印
  window.print()

  // 恢复
  setTimeout(() => {
    document.title = originalTitle
    document.body.classList.remove('pdf-exporting')
  }, 1000)

  return true
}

/**
 * 生成带时间戳的文件名
 */
export function generateFilename(prefix = 'report') {
  const now = new Date()
  const timestamp = now.toISOString().slice(0, 10).replace(/-/g, '')
  // 清理文件名中的特殊字符
  const cleanPrefix = prefix.replace(/[^\w\u4e00-\u9fa5-]/g, '_').slice(0, 30)
  return `${cleanPrefix}_${timestamp}.pdf`
}

export default {
  exportToPDF,
  generateFilename
}

#!/usr/bin/env python3
"""
文件处理器 - 支持多格式数据文件的读取和预处理
支持格式：Excel (.xlsx, .xls), PDF (.pdf), Word (.docx), CSV (.csv), TXT (.txt)
"""

import os
import json
from pathlib import Path
from datetime import datetime

import pandas as pd
import openpyxl
import PyPDF2
from docx import Document


class FileProcessor:
    """多格式文件处理器"""

    SUPPORTED_EXTENSIONS = {
        '.xlsx': 'Excel',
        '.xls': 'Excel',
        '.pdf': 'PDF',
        '.docx': 'Word',
        '.csv': 'CSV',
        '.txt': 'TXT'
    }

    def __init__(self, upload_dir: str = 'uploads'):
        self.upload_dir = Path(upload_dir)

    def scan_files(self) -> list[dict]:
        """扫描上传目录中的文件"""
        files = []
        if not self.upload_dir.exists():
            return files

        for file_path in self.upload_dir.iterdir():
            if file_path.is_file():
                ext = file_path.suffix.lower()
                if ext in self.SUPPORTED_EXTENSIONS:
                    files.append({
                        'name': file_path.name,
                        'path': str(file_path),
                        'type': self.SUPPORTED_EXTENSIONS[ext],
                        'size': self._format_size(file_path.stat().st_size),
                        'extension': ext
                    })
        return files

    def _format_size(self, size: int) -> str:
        """格式化文件大小"""
        for unit in ['B', 'KB', 'MB', 'GB']:
            if size < 1024:
                return f"{size:.1f} {unit}"
            size /= 1024
        return f"{size:.1f} TB"

    def read_excel(self, file_path: str) -> dict:
        """读取 Excel 文件"""
        result = {
            'type': 'Excel',
            'sheets': {},
            'summary': ''
        }

        try:
            xl = pd.ExcelFile(file_path)
            for sheet_name in xl.sheet_names:
                df = pd.read_excel(xl, sheet_name=sheet_name)
                result['sheets'][sheet_name] = {
                    'rows': len(df),
                    'columns': list(df.columns),
                    'data': df.to_dict('records')[:100],  # 限制前100行
                    'stats': self._get_dataframe_stats(df)
                }

            total_rows = sum(s['rows'] for s in result['sheets'].values())
            result['summary'] = f"{len(xl.sheet_names)} 个工作表，共 {total_rows} 行数据"

        except Exception as e:
            result['error'] = str(e)

        return result

    def read_csv(self, file_path: str) -> dict:
        """读取 CSV 文件"""
        result = {
            'type': 'CSV',
            'data': [],
            'summary': ''
        }

        try:
            df = pd.read_csv(file_path)
            result['rows'] = len(df)
            result['columns'] = list(df.columns)
            result['data'] = df.to_dict('records')[:100]
            result['stats'] = self._get_dataframe_stats(df)
            result['summary'] = f"{len(df)} 行, {len(df.columns)} 列"

        except Exception as e:
            result['error'] = str(e)

        return result

    def read_pdf(self, file_path: str) -> dict:
        """读取 PDF 文件"""
        result = {
            'type': 'PDF',
            'pages': [],
            'summary': ''
        }

        try:
            with open(file_path, 'rb') as f:
                reader = PyPDF2.PdfReader(f)
                for i, page in enumerate(reader.pages):
                    text = page.extract_text()
                    result['pages'].append({
                        'page': i + 1,
                        'text': text[:2000] if text else ''  # 限制每页2000字符
                    })

            result['summary'] = f"{len(result['pages'])} 页"

        except Exception as e:
            result['error'] = str(e)

        return result

    def read_docx(self, file_path: str) -> dict:
        """读取 Word 文件"""
        result = {
            'type': 'Word',
            'paragraphs': [],
            'tables': [],
            'summary': ''
        }

        try:
            doc = Document(file_path)

            # 读取段落
            for para in doc.paragraphs:
                if para.text.strip():
                    result['paragraphs'].append(para.text)

            # 读取表格
            for table in doc.tables:
                table_data = []
                for row in table.rows:
                    row_data = [cell.text for cell in row.cells]
                    table_data.append(row_data)
                result['tables'].append(table_data)

            result['summary'] = f"{len(result['paragraphs'])} 段落, {len(result['tables'])} 个表格"

        except Exception as e:
            result['error'] = str(e)

        return result

    def read_txt(self, file_path: str) -> dict:
        """读取 TXT 文件"""
        result = {
            'type': 'TXT',
            'content': '',
            'summary': ''
        }

        try:
            with open(file_path, 'r', encoding='utf-8') as f:
                content = f.read()
            result['content'] = content[:10000]  # 限制10000字符
            result['lines'] = len(content.split('\n'))
            result['summary'] = f"{result['lines']} 行, {len(content)} 字符"

        except Exception as e:
            result['error'] = str(e)

        return result

    def _get_dataframe_stats(self, df: pd.DataFrame) -> dict:
        """获取 DataFrame 的统计信息"""
        stats = {
            'numeric_columns': [],
            'categorical_columns': []
        }

        for col in df.columns:
            if pd.api.types.is_numeric_dtype(df[col]):
                stats['numeric_columns'].append({
                    'name': col,
                    'min': float(df[col].min()) if not pd.isna(df[col].min()) else None,
                    'max': float(df[col].max()) if not pd.isna(df[col].max()) else None,
                    'mean': float(df[col].mean()) if not pd.isna(df[col].mean()) else None,
                    'sum': float(df[col].sum()) if not pd.isna(df[col].sum()) else None
                })
            else:
                unique_values = df[col].nunique()
                stats['categorical_columns'].append({
                    'name': col,
                    'unique_count': unique_values,
                    'top_values': df[col].value_counts().head(5).to_dict()
                })

        return stats

    def process_file(self, file_path: str) -> dict:
        """处理单个文件"""
        path = Path(file_path)
        ext = path.suffix.lower()

        if ext in ['.xlsx', '.xls']:
            return self.read_excel(file_path)
        elif ext == '.csv':
            return self.read_csv(file_path)
        elif ext == '.pdf':
            return self.read_pdf(file_path)
        elif ext == '.docx':
            return self.read_docx(file_path)
        elif ext == '.txt':
            return self.read_txt(file_path)
        else:
            return {'error': f'不支持的文件格式: {ext}'}

    def process_all(self) -> dict:
        """处理所有上传的文件"""
        files = self.scan_files()
        results = {
            'processed_at': datetime.now().isoformat(),
            'files': []
        }

        for file_info in files:
            file_data = self.process_file(file_info['path'])
            file_data['name'] = file_info['name']
            file_data['size'] = file_info['size']
            results['files'].append(file_data)

        return results


def main():
    """主函数 - 处理上传目录中的所有文件"""
    processor = FileProcessor()
    results = processor.process_all()

    # 输出到 outputs 目录
    output_path = Path('outputs/reports/processed_data.json')
    output_path.parent.mkdir(parents=True, exist_ok=True)

    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(results, f, ensure_ascii=False, indent=2)

    print(f"处理完成，结果保存到: {output_path}")
    print(f"共处理 {len(results['files'])} 个文件")


if __name__ == '__main__':
    main()

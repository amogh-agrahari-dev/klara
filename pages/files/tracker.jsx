import Navbar from '@/components/Navbar'
import React, { useState, useRef } from 'react'

const FILE_TYPES = {
  pdf: { label: 'PDF', color: 'rose', icon: '\u{1F4C4}', ext: ['.pdf'] },
  image: { label: 'Image', color: 'blue', icon: '\u{1F5BC}\uFE0F', ext: ['.jpg', '.jpeg', '.png', '.gif', '.webp', '.svg'] },
  video: { label: 'Video', color: 'purple', icon: '\u{1F3AC}', ext: ['.mp4', '.mov', '.avi', '.mkv'] },
  audio: { label: 'Audio', color: 'amber', icon: '\u{1F3B5}', ext: ['.mp3', '.wav', '.ogg', '.flac'] },
  doc: { label: 'Doc', color: 'emerald', icon: '\u{1F4DD}', ext: ['.doc', '.docx', '.txt', '.md'] },
  other: { label: 'Other', color: 'slate', icon: '\u{1F4E6}', ext: [] },
}
const MAN_CITY = {

}

const COLOR_MAP = {
  rose: { text: 'text-rose-400', border: 'border-rose-500/25', badge: 'bg-rose-500/10', bar: 'bg-rose-500', glow: 'shadow-[0_0_8px_2px_rgba(244,63,94,0.2)]' },
  blue: { text: 'text-blue-400', border: 'border-blue-500/25', badge: 'bg-blue-500/10', bar: 'bg-blue-500', glow: 'shadow-[0_0_8px_2px_rgba(59,130,246,0.2)]' },
  purple: { text: 'text-purple-400', border: 'border-purple-500/25', badge: 'bg-purple-500/10', bar: 'bg-purple-500', glow: 'shadow-[0_0_8px_2px_rgba(168,85,247,0.2)]' },
  amber: { text: 'text-amber-400', border: 'border-amber-500/25', badge: 'bg-amber-500/10', bar: 'bg-amber-500', glow: 'shadow-[0_0_8px_2px_rgba(245,158,11,0.2)]' },
  emerald: { text: 'text-emerald-400', border: 'border-emerald-500/25', badge: 'bg-emerald-500/10', bar: 'bg-emerald-500', glow: 'shadow-[0_0_8px_2px_rgba(16,185,129,0.2)]' },
  slate: { text: 'text-slate-400', border: 'border-slate-600/30', badge: 'bg-slate-800', bar: 'bg-slate-500', glow: 'shadow-[0_0_8px_2px_rgba(100,116,139,0.15)]' },
}

const STORAGE_LIMIT_MB = 500

const INITIAL_FILES = [
  { id: 1, name: 'Q2_Budget_Report.pdf', size: 2.4, type: 'pdf', tag: 'Finance', date: '2026-06-01' },
  { id: 2, name: 'Team_Photo.png', size: 4.1, type: 'image', tag: 'Work', date: '2026-06-03' },
  { id: 3, name: 'Project_Overview.docx', size: 0.8, type: 'doc', tag: 'Work', date: '2026-06-07' },
  { id: 4, name: 'Demo_Walkthrough.mp4', size: 52.3, type: 'video', tag: 'Media', date: '2026-06-10' },
  { id: 5, name: 'Podcast_Episode_12.mp3', size: 18.7, type: 'audio', tag: 'Personal', date: '2026-06-12' },
  { id: 6, name: 'Architecture_Diagram.svg', size: 0.3, type: 'image', tag: 'Work', date: '2026-06-14' },
  { id: 7, name: 'Tax_Filing_2025.pdf', size: 1.6, type: 'pdf', tag: 'Finance', date: '2026-06-15' },
  { id: 8, name: 'README.md', size: 0.1, type: 'doc', tag: 'Personal', date: '2026-06-20' },
]

const TAGS = ['All', 'Finance', 'Work', 'Media', 'Personal']

function getFileType(filename) {
  const ext = '.' + filename.split('.').pop().toLowerCase()
  for (const [key, val] of Object.entries(FILE_TYPES)) {
    if (key === 'other') continue
    if (val.ext.includes(ext)) return key
  }
  return 'other'
}

function formatSize(mb) {
  if (mb < 1) return Math.round(mb * 1024) + ' KB'
  return mb.toFixed(1) + ' MB'
}

export default function FilesTracker() {
  const [files, setFiles] = useState(INITIAL_FILES)
  const [filterTag, setFilterTag] = useState('All')
  const [filterType, setFilterType] = useState('All')
  const [dragOver, setDragOver] = useState(false)
  const [nextId, setNextId] = useState(INITIAL_FILES.length + 1)
  const fileInputRef = useRef(null)

  const totalUsedMB = files.reduce((s, f) => s + f.size, 0)
  const storagePct = Math.min(100, Math.round((totalUsedMB / STORAGE_LIMIT_MB) * 100))
  const storageColor = storagePct < 60 ? 'bg-emerald-500' : storagePct < 85 ? 'bg-amber-500' : 'bg-rose-500'

  const typeCounts = Object.fromEntries(
    Object.keys(FILE_TYPES).map(k => [k, files.filter(f => f.type === k).length])
  )

  const displayed = files.filter(f => {
    const tagOk = filterTag === 'All' || f.tag === filterTag
    const typeOk = filterType === 'All' || f.type === filterType
    return tagOk && typeOk
  })

  const ingestFiles = (rawFiles) => {
    const newEntries = Array.from(rawFiles).map((file, i) => ({
      id: nextId + i,
      name: file.name,
      size: parseFloat((file.size / (1024 * 1024)).toFixed(2)) || 0.1,
      type: getFileType(file.name),
      tag: 'Personal',
      date: new Date().toISOString().slice(0, 10),
    }))
    setFiles(prev => [...newEntries, ...prev])
    setNextId(n => n + rawFiles.length)
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setDragOver(false)
    if (e.dataTransfer.files.length) ingestFiles(e.dataTransfer.files)
  }

  const handleFileInput = (e) => {
    if (e.target.files.length) ingestFiles(e.target.files)
  }

  const handleDelete = (id) => setFiles(prev => prev.filter(f => f.id !== id))

  const uniqueTypeCount = Object.values(typeCounts).filter(Boolean).length

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans overflow-hidden">
      <div className="absolute top-16 left-10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl pointer-events-none"></div>

      <Navbar />

      <div className="flex-grow relative z-10 px-6 py-8 max-w-7xl mx-auto w-full space-y-8">

        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">Files Tracker</h1>
            <p className="text-slate-500 text-sm mt-1">Upload, tag, and manage your personal documents and assets</p>
          </div>
          <div className="text-xs text-slate-500 font-mono border border-slate-800 px-3 py-1.5 rounded-full bg-slate-900/60">
            {files.length} file{files.length !== 1 ? 's' : ''} stored
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5" style={{ perspective: '1200px' }}>
          {[
            { label: 'Total Files', value: String(files.length), sub: 'Across all categories', icon: '\u{1F4C1}', color: 'blue' },
            { label: 'Storage Used', value: formatSize(totalUsedMB), sub: 'of ' + STORAGE_LIMIT_MB + ' MB', icon: '\u{1F4BE}', color: 'amber' },
            { label: 'Storage Free', value: formatSize(Math.max(0, STORAGE_LIMIT_MB - totalUsedMB)), sub: (100 - storagePct) + '% remaining', icon: '\u2705', color: 'emerald' },
            { label: 'File Types', value: uniqueTypeCount + ' types', sub: 'PDF, Image, Video & more', icon: '\u{1F5C2}\uFE0F', color: 'purple' },
          ].map(({ label, value, sub, icon, color }) => (
            <div key={label} className="bg-slate-900/40 backdrop-blur-xl border border-slate-900/80 border-t-white/[0.04] border-l-white/[0.04] p-5 rounded-2xl flex flex-col space-y-3 shadow-[6px_6px_20px_rgba(0,0,0,0.5),-3px_-3px_12px_rgba(255,255,255,0.015)] transition-all duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <span className="text-xl">{icon}</span>
                <span className={'text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider border ' + COLOR_MAP[color].badge + ' ' + COLOR_MAP[color].text + ' ' + COLOR_MAP[color].border}>{label}</span>
              </div>
              <p className="text-2xl font-extrabold text-slate-100">{value}</p>
              <p className="text-xs text-slate-500">{sub}</p>
            </div>
          ))}
        </div>

        <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-900/80 border-t-white/[0.04] border-l-white/[0.04] p-6 rounded-2xl shadow-[6px_6px_20px_rgba(0,0,0,0.5),-3px_-3px_12px_rgba(255,255,255,0.015)]">
          <div className="flex items-center justify-between mb-3">
            <span className="text-sm font-semibold text-slate-300">Storage Usage</span>
            <span className={'text-sm font-bold ' + (storagePct >= 85 ? 'text-rose-400' : storagePct >= 60 ? 'text-amber-400' : 'text-emerald-400')}>{storagePct}%</span>
          </div>
          <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden border border-slate-800/60">
            <div className={'h-full rounded-full transition-all duration-700 ' + storageColor} style={{ width: storagePct + '%' }}></div>
          </div>
          <div className="flex justify-between mt-2 text-[10px] text-slate-600">
            <span>0 MB</span><span>{STORAGE_LIMIT_MB} MB</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" style={{ perspective: '1200px' }}>

          <div className="lg:col-span-1 space-y-6">
            <div
              onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current && fileInputRef.current.click()}
              className={'bg-slate-900/40 backdrop-blur-xl border-2 border-dashed rounded-2xl p-8 flex flex-col items-center justify-center gap-4 transition-all duration-300 cursor-pointer shadow-[6px_6px_20px_rgba(0,0,0,0.5),-3px_-3px_12px_rgba(255,255,255,0.015)] hover:-translate-y-1 ' + (dragOver ? 'border-blue-500/70 bg-blue-500/5 shadow-[0_0_20px_rgba(59,130,246,0.1)]' : 'border-slate-800/80 hover:border-slate-700')}
            >
              <input ref={fileInputRef} type="file" multiple className="hidden" onChange={handleFileInput} />
              <div className={'w-16 h-16 rounded-2xl flex items-center justify-center text-3xl transition-all duration-300 shadow-[inset_1px_1px_4px_rgba(255,255,255,0.04)] ' + (dragOver ? 'bg-blue-500/20' : 'bg-slate-800/60')}>
                {dragOver ? '\u{1F4C2}' : '\u{1F4E4}'}
              </div>
              <div className="text-center">
                <p className="text-sm font-semibold text-slate-300">{dragOver ? 'Drop to upload' : 'Drop files here'}</p>
                <p className="text-xs text-slate-500 mt-1">or <span className="text-blue-400 underline underline-offset-2">click to browse</span></p>
              </div>
              <div className="flex flex-wrap gap-2 justify-center mt-1">
                {Object.values(FILE_TYPES).slice(0, 5).map(t => (
                  <span key={t.label} className="text-[10px] px-2 py-0.5 rounded-full border border-slate-800 bg-slate-900/60 text-slate-500">{t.icon} {t.label}</span>
                ))}
              </div>
            </div>

            <div className="bg-slate-900/40 backdrop-blur-xl border border-slate-900/80 border-t-white/[0.04] border-l-white/[0.04] p-6 rounded-2xl shadow-[6px_6px_20px_rgba(0,0,0,0.5),-3px_-3px_12px_rgba(255,255,255,0.015)] transition-all duration-300 hover:-translate-y-1">
              <h2 className="text-base font-extrabold text-slate-200 pb-4 border-b border-slate-900/60 mb-5">By File Type</h2>
              <div className="space-y-3.5">
                {Object.entries(FILE_TYPES).map(([key, ft]) => {
                  const count = typeCounts[key] || 0
                  const sizeMB = files.filter(f => f.type === key).reduce((s, f) => s + f.size, 0)
                  const typePct = Math.min(100, Math.round((count / Math.max(1, files.length)) * 100))
                  const c = COLOR_MAP[ft.color]
                  return (
                    <div key={key} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="flex items-center gap-1.5">
                          <span>{ft.icon}</span>
                          <span className="text-slate-300 font-medium">{ft.label}</span>
                        </span>
                        <span className={'font-semibold ' + c.text}>
                          {count} file{count !== 1 ? 's' : ''} <span className="text-slate-600 font-normal">· {formatSize(sizeMB)}</span>
                        </span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800/60">
                        <div className={'h-full rounded-full transition-all duration-700 ' + c.bar + ' ' + c.glow} style={{ width: typePct + '%' }}></div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          <div className="lg:col-span-2 bg-slate-900/40 backdrop-blur-xl border border-slate-900/80 border-t-white/[0.04] border-l-white/[0.04] p-6 rounded-2xl shadow-[8px_8px_24px_rgba(0,0,0,0.55),-4px_-4px_16px_rgba(255,255,255,0.02)] transition-all duration-300 hover:-translate-y-1 flex flex-col">
            <div className="flex flex-col gap-3 pb-4 border-b border-slate-900/60 mb-5">
              <div>
                <h2 className="text-base font-extrabold text-slate-200">File Repository</h2>
                <p className="text-xs text-slate-500 mt-0.5">{displayed.length} file{displayed.length !== 1 ? 's' : ''} shown</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="text-[10px] text-slate-600 font-semibold uppercase tracking-wider self-center mr-1">Tag:</span>
                {TAGS.map(tag => (
                  <button key={tag} onClick={() => setFilterTag(tag)}
                    className={'text-[10px] font-semibold px-3 py-1 rounded-full border transition-all duration-200 cursor-pointer ' + (filterTag === tag ? 'bg-blue-600 text-white border-blue-500' : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-300')}>
                    {tag}
                  </button>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="text-[10px] text-slate-600 font-semibold uppercase tracking-wider self-center mr-1">Type:</span>
                {['All', ...Object.keys(FILE_TYPES)].map(type => (
                  <button key={type} onClick={() => setFilterType(type)}
                    className={'text-[10px] font-semibold px-3 py-1 rounded-full border transition-all duration-200 cursor-pointer ' + (filterType === type ? 'bg-purple-600 text-white border-purple-500' : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-300')}>
                    {type === 'All' ? 'All' : FILE_TYPES[type].icon + ' ' + FILE_TYPES[type].label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex-grow overflow-y-auto space-y-3 pr-1 max-h-[65vh]" style={{ scrollbarWidth: 'none' }}>
              {displayed.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16 space-y-2">
                  <svg className="w-10 h-10 text-slate-700" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 19a2 2 0 01-2-2V7a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1M5 19h14a2 2 0 002-2v-5a2 2 0 00-2-2H9a2 2 0 00-2 2v5a2 2 0 01-2 2z" />
                  </svg>
                  <p className="text-xs text-slate-600 font-light">No files match your filters</p>
                </div>
              ) : (
                displayed.map(file => {
                  const ft = FILE_TYPES[file.type]
                  const c = COLOR_MAP[ft.color]
                  return (
                    <div key={file.id} className="group relative flex items-center justify-between gap-4 bg-slate-950/40 border border-slate-900 p-4 rounded-2xl transition-all duration-300 shadow-[3px_3px_8px_rgba(0,0,0,0.45),-1px_-1px_5px_rgba(255,255,255,0.015)] hover:-translate-y-0.5 hover:border-slate-800 hover:shadow-[5px_5px_12px_rgba(0,0,0,0.5)]">
                      <div className={'absolute left-0 top-3 bottom-3 w-0.5 rounded-full ' + c.bar + ' opacity-60'}></div>
                      <div className={'w-10 h-10 min-w-[2.5rem] rounded-xl flex items-center justify-center text-lg ' + c.badge + ' border ' + c.border + ' shadow-[inset_1px_1px_3px_rgba(255,255,255,0.04)]'}>
                        {ft.icon}
                      </div>
                      <div className="flex-grow min-w-0">
                        <p className="text-sm font-semibold text-slate-200 truncate">{file.name}</p>
                        <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                          <span className={'text-[10px] font-bold uppercase tracking-wider ' + c.text}>{ft.label}</span>
                          <span className="text-[10px] text-slate-600">•</span>
                          <span className="text-[10px] text-slate-500 font-mono">{formatSize(file.size)}</span>
                          <span className="text-[10px] text-slate-600">•</span>
                          <span className="text-[10px] text-slate-500">{file.date}</span>
                        </div>
                      </div>
                      <span className="flex-shrink-0 text-[10px] px-2 py-0.5 rounded-full border border-slate-700 bg-slate-900/60 text-slate-400 font-semibold hidden sm:block">{file.tag}</span>
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="text-slate-500 hover:text-blue-400 cursor-pointer p-1.5 rounded-lg hover:bg-slate-800/60 transition-colors" title="Download">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                          </svg>
                        </button>
                        <button onClick={() => handleDelete(file.id)} className="text-slate-500 hover:text-rose-400 cursor-pointer p-1.5 rounded-lg hover:bg-slate-800/60 transition-colors" title="Delete">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  )
                })
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

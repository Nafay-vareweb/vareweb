'use client'

import React, { useState, useRef, useCallback } from 'react'
import { Textarea } from '@/components/ui/textarea'
import { Image as ImageIcon, Loader2, Maximize2, Minimize2 } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'

interface MarkdownEditorProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  rows?: number
  className?: string
}

export function MarkdownEditor({ value, onChange, placeholder, rows = 20, className = '' }: MarkdownEditorProps) {
  const [isUploading, setIsUploading] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const insertAtCursor = (textToInsert: string) => {
    const textarea = textareaRef.current
    if (!textarea) return

    const start = textarea.selectionStart
    const end = textarea.selectionEnd
    const newValue = value.substring(0, start) + textToInsert + value.substring(end)
    
    onChange(newValue)

    // Reset cursor position after React update
    setTimeout(() => {
      textarea.focus()
      textarea.setSelectionRange(start + textToInsert.length, start + textToInsert.length)
    }, 0)
  }

  const handleUpload = async (file: File) => {
    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file')
      return
    }

    setIsUploading(true)
    const formData = new FormData()
    formData.append('file', file)

    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      if (res.ok) {
        const data = await res.json()
        const markdownImage = `\n![${file.name}](${data.url})\n`
        insertAtCursor(markdownImage)
        toast.success('Image uploaded and inserted')
      } else {
        toast.error('Failed to upload image')
      }
    } catch (error) {
      console.error('Upload error:', error)
      toast.error('An error occurred during upload')
    } finally {
      setIsUploading(false)
    }
  }

  const onDrop = useCallback((e: React.DragEvent) => {
    const files = e.dataTransfer.files
    if (files && files.length > 0) {
      e.preventDefault()
      e.stopPropagation()
      setIsDragging(false)
      handleUpload(files[0])
    }
  }, [value, onChange])

  const onDragOver = useCallback((e: React.DragEvent) => {
    if (e.dataTransfer.types.includes('Files')) {
      e.preventDefault()
      e.stopPropagation()
      setIsDragging(true)
    }
  }, [])

  const onDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsDragging(false)
  }, [])

  return (
    <div className={`relative flex flex-col border border-vare-border dark:border-slate-800 rounded-xl overflow-hidden bg-white dark:bg-slate-900 ${className}`}>
      {/* Editor Toolbar */}
      <div className="flex items-center justify-between px-3 py-2 border-b border-vare-border dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/50">
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 text-vare-gray hover:text-vare-purple hover:bg-vare-purple/10"
            onClick={() => document.getElementById('content-image-upload')?.click()}
            title="Insert Image"
            disabled={isUploading}
          >
            {isUploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ImageIcon className="h-4 w-4" />}
          </Button>
          <input
            id="content-image-upload"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0]
              if (file) handleUpload(file)
            }}
          />
          <div className="w-px h-4 bg-vare-border dark:bg-slate-800 mx-1" />
          <span className="text-[10px] font-bold text-vare-gray uppercase tracking-widest px-2">Markdown Editor</span>
        </div>
        <div className="flex items-center gap-2">
           <span className="text-[10px] text-vare-gray italic">Tip: Drag & drop images directly into the editor</span>
        </div>
      </div>

      <div className="relative flex-1">
        <Textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onDrop={onDrop}
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          placeholder={placeholder}
          rows={rows}
          className={`font-mono text-sm border-0 focus-visible:ring-0 resize-y min-h-[400px] p-4 bg-transparent dark:text-slate-100 placeholder:text-slate-400
            ${isDragging ? 'bg-vare-purple/5' : ''}
          `}
        />
        
        {isDragging && (
          <div className="absolute inset-0 z-10 flex items-center justify-center bg-vare-purple/10 backdrop-blur-[2px] pointer-events-none">
            <div className="flex flex-col items-center gap-3 p-8 rounded-2xl bg-white dark:bg-slate-900 shadow-2xl border-2 border-dashed border-vare-purple animate-in zoom-in-95 duration-200">
              <div className="p-4 bg-vare-purple/10 rounded-full">
                <Upload className="h-8 w-8 text-vare-purple animate-bounce" />
              </div>
              <p className="font-bold text-vare-slate dark:text-slate-100">Drop to upload and insert image</p>
            </div>
          </div>
        )}
      </div>
      
      <div className="px-4 py-2 bg-slate-50/50 dark:bg-slate-800/50 border-t border-vare-border dark:border-slate-800 flex justify-between items-center text-[10px] text-vare-gray">
        <span>{value.length} characters</span>
        <span>Supports GitHub Flavored Markdown</span>
      </div>
    </div>
  )
}

// Re-export Upload from lucide-react for the component
import { Upload } from 'lucide-react'

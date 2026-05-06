'use client'

import React, { useState, useCallback } from 'react'
import { Upload, X, ImageIcon, Loader2 } from 'lucide-react'
import { toast } from 'sonner'

interface BlogImageUploadProps {
  value: string
  onChange: (url: string) => void
  label?: string
  className?: string
}

export function BlogImageUpload({ value, onChange, label, className = '' }: BlogImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [isUploading, setIsUploading] = useState(false)

  const onDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const onDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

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
        onChange(data.url)
        toast.success('Image uploaded successfully')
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
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files?.[0]
    if (file) {
      handleUpload(file)
    }
  }, [onChange])

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      handleUpload(file)
    }
  }

  return (
    <div className={`space-y-2 ${className}`}>
      {label && <label className="text-sm font-medium text-vare-slate dark:text-slate-200">{label}</label>}
      
      <div
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        className={`relative group border-2 border-dashed rounded-xl transition-all duration-200 flex flex-col items-center justify-center p-4 min-h-[160px] cursor-pointer
          ${isDragging ? 'border-vare-purple bg-vare-purple/5' : 'border-vare-border dark:border-slate-800 hover:border-vare-purple/50 bg-slate-50/50 dark:bg-slate-800/30'}
          ${value ? 'p-0 overflow-hidden' : ''}
        `}
      >
        {isUploading ? (
          <div className="flex flex-col items-center gap-2">
            <Loader2 className="h-8 w-8 animate-spin text-vare-purple" />
            <span className="text-xs font-medium text-vare-gray">Uploading...</span>
          </div>
        ) : value ? (
          <div className="relative w-full h-full group">
            <img src={value} alt="Preview" className="w-full h-40 object-cover rounded-lg" />
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
              <button
                onClick={() => onChange('')}
                className="p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 text-center" onClick={() => document.getElementById('image-upload-input')?.click()}>
            <div className="p-3 bg-white dark:bg-slate-800 rounded-full shadow-sm border border-vare-border dark:border-slate-700">
              <Upload className="h-5 w-5 text-vare-purple" />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-semibold text-vare-slate dark:text-slate-200">Click or drag image to upload</p>
              <p className="text-xs text-vare-gray dark:text-slate-400">PNG, JPG, WEBP up to 5MB</p>
            </div>
          </div>
        )}
        <input
          id="image-upload-input"
          type="file"
          accept="image/*"
          className="hidden"
          onChange={onFileChange}
        />
      </div>
    </div>
  )
}

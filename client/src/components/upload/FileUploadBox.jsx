import React, { useState, useRef } from 'react'
import { Upload, FileText, X } from 'lucide-react'

const FileUploadBox = ({ onAnalyze, disabled }) => {
  const [activeTab, setActiveTab] = useState('file')
  const [file, setFile] = useState(null)
  const [text, setText] = useState('')
  const [dragActive, setDragActive] = useState(false)
  const inputRef = useRef(null)

  const handleDrag = (e) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0])
    }
  }

  const handleChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0])
    }
  }

  const handleSubmit = () => {
    if (activeTab === 'file' && file) {
      onAnalyze(file, null, file.name)
    } else if (activeTab === 'text' && text.trim()) {
      onAnalyze(null, text, 'contract.txt')
    }
  }

  const fileSize = file ? (file.size / 1024 / 1024).toFixed(2) : 0

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 animate-slide-up">
      {/* Tabs */}
      <div className="flex border-b border-gray-200 dark:border-gray-700 mb-8">
        <button
          onClick={() => {
            setActiveTab('file')
            setText('')
          }}
          className={`px-6 py-3 font-semibold transition-colors border-b-2 -mb-1 ${
            activeTab === 'file'
              ? 'text-blue-600 border-blue-600 dark:text-blue-400 dark:border-blue-400'
              : 'text-gray-600 dark:text-gray-400 border-transparent'
          }`}
        >
          <Upload className="inline mr-2" size={20} />
          Upload File
        </button>
        <button
          onClick={() => {
            setActiveTab('text')
            setFile(null)
          }}
          className={`px-6 py-3 font-semibold transition-colors border-b-2 -mb-1 ${
            activeTab === 'text'
              ? 'text-blue-600 border-blue-600 dark:text-blue-400 dark:border-blue-400'
              : 'text-gray-600 dark:text-gray-400 border-transparent'
          }`}
        >
          <FileText className="inline mr-2" size={20} />
          Paste Text
        </button>
      </div>

      {/* File Upload Tab */}
      {activeTab === 'file' && (
        <div>
          <input
            ref={inputRef}
            type="file"
            onChange={handleChange}
            accept=".pdf,.doc,.docx,.txt"
            className="hidden"
          />

          <div
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => inputRef.current?.click()}
            className={`border-2 border-dashed rounded-xl p-12 text-center cursor-pointer transition-all ${
              dragActive
                ? 'border-blue-500 bg-blue-50 dark:bg-blue-900'
                : 'border-gray-300 dark:border-gray-600 hover:border-blue-400'
            }`}
          >
            <div className="flex justify-center mb-4">
              <Upload
                size={48}
                className={`transition-colors ${
                  dragActive
                    ? 'text-blue-600 dark:text-blue-400'
                    : 'text-gray-400'
                }`}
              />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Drag and drop your file here
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              or click to browse (PDF, Word, TXT)
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-500">
              Maximum file size: 10 MB
            </p>
          </div>

          {file && (
            <div className="mt-6 p-4 bg-green-50 dark:bg-green-900 rounded-lg flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="text-green-600 dark:text-green-400" size={24} />
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">{file.name}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{fileSize} MB</p>
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setFile(null)
                }}
                className="p-1 hover:bg-green-200 dark:hover:bg-green-800 rounded transition-colors"
              >
                <X size={20} className="text-green-600 dark:text-green-400" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Text Input Tab */}
      {activeTab === 'text' && (
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            Paste your contract text here:
          </label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste your contract text here..."
            className="w-full h-64 p-4 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          />
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
            {text.length} characters
          </p>
        </div>
      )}

      {/* Analyze Button */}
      <button
        onClick={handleSubmit}
        disabled={disabled || (activeTab === 'file' ? !file : !text.trim())}
        className="w-full mt-8 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold py-3 rounded-lg transition-all hover-lift disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Analyze Contract
      </button>
    </div>
  )
}

export default FileUploadBox

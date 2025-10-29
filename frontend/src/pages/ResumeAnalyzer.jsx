import React, { useState, useEffect } from 'react'
import { resumeService } from '../services/resumeService'

const ResumeAnalyzer = () => {
  const [jobRoles, setJobRoles] = useState({})
  const [selectedCategory, setSelectedCategory] = useState('')
  const [selectedRole, setSelectedRole] = useState('')
  const [analysis, setAnalysis] = useState(null)
  const [loading, setLoading] = useState(false)
  const [analyzerType, setAnalyzerType] = useState('standard') // 'standard' or 'ai'
  const [customJobDesc, setCustomJobDesc] = useState('')

  useEffect(() => {
    loadJobRoles()
  }, [])

  const loadJobRoles = async () => {
    try {
      const roles = await resumeService.getJobRoles()
      setJobRoles(roles)
      // Set default category
      const firstCategory = Object.keys(roles)[0]
      setSelectedCategory(firstCategory)
    } catch (error) {
      console.error('Failed to load job roles:', error)
    }
  }

  const handleFileUpload = async (event) => {
    const file = event.target.files[0]
    if (!file) return

    if (!selectedRole) {
      alert('Please select a job role first')
      return
    }

    setLoading(true)
    try {
      let result
      if (analyzerType === 'standard') {
        result = await resumeService.analyzeStandard(file, selectedCategory, selectedRole)
      } else {
        result = await resumeService.analyzeAI(file, selectedRole, customJobDesc)
      }
      setAnalysis(result)
    } catch (error) {
      console.error('Analysis failed:', error)
      alert('Analysis failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
          Resume Analyzer
        </h1>

        {/* Analyzer Type Tabs */}
        <div className="flex space-x-4 mb-8">
          <button
            onClick={() => setAnalyzerType('standard')}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              analyzerType === 'standard'
                ? 'bg-purple-600 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            Standard Analyzer
          </button>
          <button
            onClick={() => setAnalyzerType('ai')}
            className={`px-6 py-3 rounded-lg font-medium transition-colors ${
              analyzerType === 'ai'
                ? 'bg-purple-600 text-white'
                : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
            }`}
          >
            AI Analyzer
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Panel - Input */}
          <div className="lg:col-span-1">
            <div className="card">
              <h3 className="text-xl font-semibold mb-4">Analysis Settings</h3>
              
              {/* Job Role Selection */}
              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Job Category</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="input-field"
                >
                  {Object.keys(jobRoles).map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium mb-2">Specific Role</label>
                <select
                  value={selectedRole}
                  onChange={(e) => setSelectedRole(e.target.value)}
                  className="input-field"
                >
                  <option value="">Select a role</option>
                  {selectedCategory && jobRoles[selectedCategory] && 
                    Object.keys(jobRoles[selectedCategory]).map(role => (
                      <option key={role} value={role}>{role}</option>
                    ))
                  }
                </select>
              </div>

              {/* AI Analyzer Options */}
              {analyzerType === 'ai' && (
                <div className="mb-6">
                  <label className="block text-sm font-medium mb-2">
                    Custom Job Description (Optional)
                  </label>
                  <textarea
                    value={customJobDesc}
                    onChange={(e) => setCustomJobDesc(e.target.value)}
                    placeholder="Paste the specific job description for targeted analysis..."
                    className="input-field h-32 resize-none"
                  />
                </div>
              )}

              {/* File Upload */}
              <div>
                <label className="block text-sm font-medium mb-2">Upload Resume</label>
                <input
                  type="file"
                  accept=".pdf,.docx,.doc"
                  onChange={handleFileUpload}
                  disabled={loading || !selectedRole}
                  className="input-field file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-purple-50 file:text-purple-700 hover:file:bg-purple-100"
                />
                <p className="text-sm text-gray-400 mt-2">
                  Supported formats: PDF, DOCX (Max: 10MB)
                </p>
              </div>

              {loading && (
                <div className="mt-4 text-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-500 mx-auto"></div>
                  <p className="text-sm text-gray-400 mt-2">Analyzing your resume...</p>
                </div>
              )}
            </div>
          </div>

          {/* Right Panel - Results */}
          <div className="lg:col-span-2">
            {analysis ? (
              <div className="card">
                <h2 className="text-2xl font-bold mb-6">Analysis Results</h2>
                
                {/* Score Display */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="text-center p-4 bg-gray-700 rounded-lg">
                    <div className="text-3xl font-bold text-purple-400">
                      {analysis.analysis?.ats_score || analysis.analysis?.resume_score}%
                    </div>
                    <div className="text-sm text-gray-400">Overall Score</div>
                  </div>
                  <div className="text-center p-4 bg-gray-700 rounded-lg">
                    <div className="text-3xl font-bold text-green-400">
                      {analysis.analysis?.keyword_match?.score || 'N/A'}%
                    </div>
                    <div className="text-sm text-gray-400">Skills Match</div>
                  </div>
                </div>

                {/* Suggestions */}
                {analysis.analysis?.suggestions && (
                  <div className="mb-6">
                    <h3 className="text-xl font-semibold mb-3">Improvement Suggestions</h3>
                    <ul className="space-y-2">
                      {analysis.analysis.suggestions.map((suggestion, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-green-400 mr-2">✓</span>
                          <span>{suggestion}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Missing Skills */}
                {analysis.analysis?.keyword_match?.missing_skills && (
                  <div className="mb-6">
                    <h3 className="text-xl font-semibold mb-3">Missing Skills</h3>
                    <div className="flex flex-wrap gap-2">
                      {analysis.analysis.keyword_match.missing_skills.map((skill, index) => (
                        <span key={index} className="px-3 py-1 bg-red-500/20 text-red-400 rounded-full text-sm">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* AI Analysis Full Text */}
                {analyzerType === 'ai' && analysis.analysis?.analysis && (
                  <div className="mt-6 p-4 bg-gray-700 rounded-lg">
                    <h3 className="text-xl font-semibold mb-3">Detailed Analysis</h3>
                    <div className="text-gray-300 whitespace-pre-line">
                      {analysis.analysis.analysis}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="card text-center py-12">
                <div className="text-6xl mb-4">📄</div>
                <h3 className="text-xl font-semibold mb-2">
                  Upload Your Resume
                </h3>
                <p className="text-gray-400">
                  Get instant {analyzerType === 'ai' ? 'AI-powered' : ''} feedback to optimize your resume for your target role
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResumeAnalyzer
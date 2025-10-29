import React, { useState, useEffect } from 'react'
import { jobService } from '../services/jobService'

const JobSearch = () => {
  const [jobs, setJobs] = useState([])
  const [keywords, setKeywords] = useState('')
  const [location, setLocation] = useState('')
  const [loading, setLoading] = useState(false)

  const searchJobs = async () => {
    setLoading(true)
    try {
      const result = await jobService.search(keywords, location)
      setJobs(result.jobs)
    } catch (error) {
      console.error('Job search failed:', error)
      alert('Failed to search jobs')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    // Load some default jobs on component mount
    searchJobs()
  }, [])

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 bg-gradient-to-r from-green-500 to-blue-500 bg-clip-text text-transparent">
          Job Search
        </h1>

        {/* Search Filters */}
        <div className="card mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Keywords</label>
              <input
                type="text"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                className="input-field"
                placeholder="Job title, skills, company..."
                onKeyPress={(e) => e.key === 'Enter' && searchJobs()}
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Location</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="input-field"
                placeholder="City, state, or remote..."
                onKeyPress={(e) => e.key === 'Enter' && searchJobs()}
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={searchJobs}
                disabled={loading}
                className="btn-primary w-full"
              >
                {loading ? 'Searching...' : 'Search Jobs'}
              </button>
            </div>
          </div>
        </div>

        {/* Job Results */}
        <div className="space-y-4">
          {jobs.length > 0 ? (
            jobs.map(job => (
              <div key={job.id} className="card hover:bg-gray-750 transition-colors">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-2">
                      {job.title}
                    </h3>
                    <p className="text-gray-300 mb-1">{job.company}</p>
                    <p className="text-gray-400 text-sm mb-2">{job.location}</p>
                    <p className="text-gray-300 mb-3">{job.description}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-400">
                      <span>💰 {job.salary}</span>
                      <span>📅 {job.posted_date}</span>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white text-sm transition-colors">
                      Apply
                    </button>
                    <button className="px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded-lg text-white text-sm transition-colors">
                      Save
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="card text-center py-12">
              <div className="text-6xl mb-4">💼</div>
              <h3 className="text-xl font-semibold mb-2">No jobs found</h3>
              <p className="text-gray-400">
                Try adjusting your search criteria or browse recommended jobs
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default JobSearch
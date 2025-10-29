import React, { useState } from 'react'

const ResumeBuilder = () => {
  const [formData, setFormData] = useState({
    personal_info: {
      full_name: '',
      email: '',
      phone: '',
      location: '',
      linkedin: '',
      portfolio: ''
    },
    summary: '',
    experiences: [],
    education: [],
    projects: [],
    skills_categories: {
      technical: [],
      soft: [],
      languages: [],
      tools: []
    }
  })

  const [selectedTemplate, setSelectedTemplate] = useState('modern')

  const updatePersonalInfo = (field, value) => {
    setFormData(prev => ({
      ...prev,
      personal_info: {
        ...prev.personal_info,
        [field]: value
      }
    }))
  }

  const addExperience = () => {
    setFormData(prev => ({
      ...prev,
      experiences: [
        ...prev.experiences,
        {
          company: '',
          position: '',
          start_date: '',
          end_date: '',
          description: '',
          responsibilities: [],
          achievements: []
        }
      ]
    }))
  }

  const updateExperience = (index, field, value) => {
    setFormData(prev => {
      const updatedExperiences = [...prev.experiences]
      updatedExperiences[index] = {
        ...updatedExperiences[index],
        [field]: value
      }
      return { ...prev, experiences: updatedExperiences }
    })
  }

  const generateResume = async () => {
    // Basic validation
    if (!formData.personal_info.full_name || !formData.personal_info.email) {
      alert('Please fill in required fields: Name and Email')
      return
    }

    alert('Resume builder functionality will be connected to backend soon!')
    console.log('Resume Data:', formData)
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
          Resume Builder
        </h1>

        {/* Template Selection */}
        <div className="card mb-8">
          <h2 className="text-2xl font-bold mb-4">Choose Template</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Modern', 'Professional', 'Minimal', 'Creative'].map(template => (
              <button
                key={template}
                onClick={() => setSelectedTemplate(template.toLowerCase())}
                className={`p-4 border-2 rounded-lg text-center transition-colors ${
                  selectedTemplate === template.toLowerCase()
                    ? 'border-purple-500 bg-purple-500/10'
                    : 'border-gray-600 hover:border-gray-500'
                }`}
              >
                <div className="text-2xl mb-2">📄</div>
                <div className="font-medium">{template}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Personal Information */}
        <div className="card mb-8">
          <h2 className="text-2xl font-bold mb-4">Personal Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Full Name *</label>
              <input
                type="text"
                value={formData.personal_info.full_name}
                onChange={(e) => updatePersonalInfo('full_name', e.target.value)}
                className="input-field"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Email *</label>
              <input
                type="email"
                value={formData.personal_info.email}
                onChange={(e) => updatePersonalInfo('email', e.target.value)}
                className="input-field"
                placeholder="john@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Phone</label>
              <input
                type="tel"
                value={formData.personal_info.phone}
                onChange={(e) => updatePersonalInfo('phone', e.target.value)}
                className="input-field"
                placeholder="+1 (555) 123-4567"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Location</label>
              <input
                type="text"
                value={formData.personal_info.location}
                onChange={(e) => updatePersonalInfo('location', e.target.value)}
                className="input-field"
                placeholder="City, Country"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">LinkedIn</label>
              <input
                type="url"
                value={formData.personal_info.linkedin}
                onChange={(e) => updatePersonalInfo('linkedin', e.target.value)}
                className="input-field"
                placeholder="https://linkedin.com/in/username"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2">Portfolio</label>
              <input
                type="url"
                value={formData.personal_info.portfolio}
                onChange={(e) => updatePersonalInfo('portfolio', e.target.value)}
                className="input-field"
                placeholder="https://yourportfolio.com"
              />
            </div>
          </div>
        </div>

        {/* Professional Summary */}
        <div className="card mb-8">
          <h2 className="text-2xl font-bold mb-4">Professional Summary</h2>
          <textarea
            value={formData.summary}
            onChange={(e) => setFormData(prev => ({ ...prev, summary: e.target.value }))}
            className="input-field h-32 resize-none"
            placeholder="Experienced professional with expertise in..."
          />
        </div>

        {/* Work Experience */}
        <div className="card mb-8">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold">Work Experience</h2>
            <button
              onClick={addExperience}
              className="btn-primary"
            >
              Add Experience
            </button>
          </div>

          {formData.experiences.map((exp, index) => (
            <div key={index} className="border border-gray-600 rounded-lg p-4 mb-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Company</label>
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) => updateExperience(index, 'company', e.target.value)}
                    className="input-field"
                    placeholder="Company Name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Position</label>
                  <input
                    type="text"
                    value={exp.position}
                    onChange={(e) => updateExperience(index, 'position', e.target.value)}
                    className="input-field"
                    placeholder="Job Title"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Start Date</label>
                  <input
                    type="text"
                    value={exp.start_date}
                    onChange={(e) => updateExperience(index, 'start_date', e.target.value)}
                    className="input-field"
                    placeholder="MM/YYYY"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">End Date</label>
                  <input
                    type="text"
                    value={exp.end_date}
                    onChange={(e) => updateExperience(index, 'end_date', e.target.value)}
                    className="input-field"
                    placeholder="MM/YYYY or Present"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Description</label>
                <textarea
                  value={exp.description}
                  onChange={(e) => updateExperience(index, 'description', e.target.value)}
                  className="input-field h-20 resize-none"
                  placeholder="Describe your role and responsibilities..."
                />
              </div>
            </div>
          ))}
        </div>

        {/* Generate Button */}
        <div className="text-center">
          <button
            onClick={generateResume}
            className="btn-primary px-8 py-3 text-lg"
          >
            Generate Resume 📄
          </button>
        </div>
      </div>
    </div>
  )
}

export default ResumeBuilder
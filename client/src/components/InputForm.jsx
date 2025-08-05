import { useState } from 'react'

const TONE_OPTIONS = [
  { value: 'professional', label: 'Professional', description: 'Corporate and polished' },
  { value: 'friendly', label: 'Friendly', description: 'Warm and approachable' },
  { value: 'punchy', label: 'Punchy', description: 'Dynamic and confident' }
]

const INDUSTRY_OPTIONS = [
  { value: 'tech', label: 'Technology' },
  { value: 'marketing', label: 'Marketing' },
  { value: 'finance', label: 'Finance' },
  { value: 'healthcare', label: 'Healthcare' },
  { value: 'sales', label: 'Sales' },
  { value: 'education', label: 'Education' },
  { value: 'consulting', label: 'Consulting' },
  { value: 'other', label: 'Other/General' }
]

export default function InputForm({ onGenerate, initialData, error, usage }) {
  const [formData, setFormData] = useState({
    inputText: initialData?.inputText || '',
    tone: initialData?.tone || 'professional',
    industry: initialData?.industry || 'other'
  })

  const [isValid, setIsValid] = useState(false)

  const validateForm = (data) => {
    const textLength = data.inputText.trim().length
    return textLength >= 50 && textLength <= 2000
  }

  const handleInputChange = (field, value) => {
    const newData = { ...formData, [field]: value }
    setFormData(newData)
    setIsValid(validateForm(newData))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (isValid && usage.remaining > 0) {
      onGenerate(formData)
    }
  }

  const canGenerate = isValid && usage.remaining > 0

  return (
    <div className="p-4 space-y-6">
      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg fade-in">
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Input Text */}
        <div className="space-y-2">
          <label htmlFor="inputText" className="block text-sm font-medium text-gray-700">
            Your Experience & Background
          </label>
          <textarea
            id="inputText"
            value={formData.inputText}
            onChange={(e) => handleInputChange('inputText', e.target.value)}
            placeholder="Paste your resume, job description, or describe your professional experience here... (minimum 50 characters)"
            className="input-field resize-none h-48 text-base"
            style={{ minHeight: '12rem' }}
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>
              {formData.inputText.length < 50 
                ? `${50 - formData.inputText.length} more characters needed`
                : '✓ Minimum length met'
              }
            </span>
            <span>{formData.inputText.length}/2000</span>
          </div>
        </div>

        {/* Tone Selection */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-gray-700">
            Writing Tone
          </label>
          <div className="grid grid-cols-1 gap-3">
            {TONE_OPTIONS.map((option) => (
              <label
                key={option.value}
                className={`
                  relative flex cursor-pointer rounded-lg border p-4 focus:outline-none
                  ${formData.tone === option.value
                    ? 'border-blue-500 bg-blue-50 ring-2 ring-blue-500'
                    : 'border-gray-300 bg-white hover:bg-gray-50'
                  }
                `}
              >
                <input
                  type="radio"
                  name="tone"
                  value={option.value}
                  checked={formData.tone === option.value}
                  onChange={(e) => handleInputChange('tone', e.target.value)}
                  className="sr-only"
                />
                <div className="flex flex-col">
                  <span className="block text-sm font-medium text-gray-900">
                    {option.label}
                  </span>
                  <span className="block text-sm text-gray-500">
                    {option.description}
                  </span>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Industry Selection */}
        <div className="space-y-2">
          <label htmlFor="industry" className="block text-sm font-medium text-gray-700">
            Industry (Optional)
          </label>
          <select
            id="industry"
            value={formData.industry}
            onChange={(e) => handleInputChange('industry', e.target.value)}
            className="input-field"
          >
            {INDUSTRY_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        {/* Generate Button */}
        <div className="pt-4">
          {usage.remaining === 0 ? (
            <div className="text-center space-y-3">
              <p className="text-sm text-gray-600">
                You've used all 3 free generations
              </p>
              <button
                type="button"
                className="btn-primary w-full"
                onClick={() => {
                  // TODO: Open upgrade modal
                  alert('Upgrade functionality coming soon!')
                }}
              >
                Upgrade for Unlimited Access
              </button>
            </div>
          ) : (
            <button
              type="submit"
              disabled={!canGenerate}
              className="btn-primary w-full text-lg py-4"
            >
              {!isValid 
                ? 'Enter at least 50 characters to continue'
                : `Generate Professional Content (${usage.remaining} left)`
              }
            </button>
          )}
        </div>
      </form>

      {/* Help Text */}
      <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-600">
        <h3 className="font-medium text-gray-900 mb-2">💡 Tips for better results:</h3>
        <ul className="space-y-1 text-sm">
          <li>• Include specific achievements and metrics</li>
          <li>• Mention relevant skills and technologies</li>
          <li>• Describe your role and responsibilities clearly</li>
          <li>• Add industry context if applicable</li>
        </ul>
      </div>
    </div>
  )
}

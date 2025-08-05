import { useState } from 'react'
import InputForm from './components/InputForm'
import OutputDisplay from './components/OutputDisplay'
import LoadingScreen from './components/LoadingScreen'
import UsageBanner from './components/UsageBanner'

function App() {
  const [currentScreen, setCurrentScreen] = useState('input') // 'input', 'loading', 'results'
  const [formData, setFormData] = useState({
    inputText: '',
    tone: 'professional',
    industry: 'other'
  })
  const [results, setResults] = useState(null)
  const [error, setError] = useState(null)
  const [usage, setUsage] = useState({ remaining: 3, resetTime: null })

  const handleGenerate = async (data) => {
    setCurrentScreen('loading')
    setError(null)
    setFormData(data)

    try {
      const response = await fetch('http://localhost:5000/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'Failed to generate content')
      }

      setResults(result.data)
      setUsage(result.usage)
      setCurrentScreen('results')
    } catch (err) {
      setError(err.message)
      setCurrentScreen('input')
    }
  }

  const handleGenerateAnother = () => {
    setCurrentScreen('input')
    setResults(null)
    setError(null)
  }

  const handleRegenerate = () => {
    handleGenerate(formData)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Mobile-first container */}
      <div className="max-w-md mx-auto bg-white min-h-screen">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-4 py-4 sticky top-0 z-10">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-semibold text-gray-900">
              ✨ AI Resume Writer
            </h1>
            <UsageBanner usage={usage} />
          </div>
        </header>

        {/* Main Content */}
        <main className="pb-safe">
          {currentScreen === 'input' && (
            <InputForm 
              onGenerate={handleGenerate}
              initialData={formData}
              error={error}
              usage={usage}
            />
          )}

          {currentScreen === 'loading' && (
            <LoadingScreen />
          )}

          {currentScreen === 'results' && (
            <OutputDisplay 
              results={results}
              onGenerateAnother={handleGenerateAnother}
              onRegenerate={handleRegenerate}
              usage={usage}
            />
          )}
        </main>
      </div>
    </div>
  )
}

export default App

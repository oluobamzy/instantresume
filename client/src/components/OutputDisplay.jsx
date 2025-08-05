import { useState } from 'react'

export default function OutputDisplay({ results, onGenerateAnother, onRegenerate, usage }) {
  const [copiedBio, setCopiedBio] = useState(false)
  const [copiedBullets, setCopiedBullets] = useState(false)

  const copyToClipboard = async (text, type) => {
    try {
      await navigator.clipboard.writeText(text)
      if (type === 'bio') {
        setCopiedBio(true)
        setTimeout(() => setCopiedBio(false), 2000)
      } else {
        setCopiedBullets(true)
        setTimeout(() => setCopiedBullets(false), 2000)
      }
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  const handleDownload = () => {
    // TODO: Implement download functionality
    alert('Download functionality coming in Day 2!')
  }

  return (
    <div className="p-4 space-y-6 fade-in">
      {/* Success message */}
      <div className="bg-green-50 border border-green-200 text-green-600 px-4 py-3 rounded-lg">
        <p className="text-sm font-medium">✅ Content generated successfully!</p>
      </div>

      {/* LinkedIn Bio Section */}
      <div className="card space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">LinkedIn Bio</h2>
          <button
            onClick={() => copyToClipboard(results.linkedinBio, 'bio')}
            className={`btn-secondary text-sm py-2 px-3 ${copiedBio ? 'bg-green-500 text-white' : ''}`}
          >
            {copiedBio ? '✓ Copied!' : '📋 Copy'}
          </button>
        </div>
        <div className="bg-gray-50 rounded-lg p-4">
          <p className="text-gray-800 leading-relaxed whitespace-pre-line">
            {results.linkedinBio}
          </p>
        </div>
      </div>

      {/* Resume Bullets Section */}
      <div className="card space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">Resume Bullets</h2>
          <button
            onClick={() => copyToClipboard(results.resumeBullets.join('\n'), 'bullets')}
            className={`btn-secondary text-sm py-2 px-3 ${copiedBullets ? 'bg-green-500 text-white' : ''}`}
          >
            {copiedBullets ? '✓ Copied!' : '📋 Copy'}
          </button>
        </div>
        <div className="bg-gray-50 rounded-lg p-4">
          <ul className="space-y-2">
            {results.resumeBullets.map((bullet, index) => (
              <li key={index} className="text-gray-800 leading-relaxed">
                {bullet}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        {/* Primary actions */}
        <div className="grid grid-cols-1 gap-3">
          <button
            onClick={onGenerateAnother}
            className="btn-primary w-full py-4"
          >
            Generate Another ({usage.remaining} left)
          </button>
          
          {usage.remaining > 0 && (
            <button
              onClick={onRegenerate}
              className="btn-secondary w-full py-3"
            >
              🔄 Regenerate with Same Input
            </button>
          )}
        </div>

        {/* Download section */}
        <div className="border-t pt-4">
          <div className="text-center space-y-3">
            <p className="text-sm text-gray-600">
              Want to download as PDF or save your content?
            </p>
            <button
              onClick={handleDownload}
              className="btn-secondary w-full py-3"
            >
              📄 Download Options (Pro Feature)
            </button>
          </div>
        </div>
      </div>

      {/* Metadata */}
      <div className="text-xs text-gray-500 bg-gray-50 rounded-lg p-3">
        <p>Generated: {new Date(results.metadata.generatedAt).toLocaleString()}</p>
        <p>Tone: {results.metadata.tone} • Industry: {results.metadata.industry}</p>
      </div>
    </div>
  )
}

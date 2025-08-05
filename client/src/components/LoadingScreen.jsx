export default function LoadingScreen() {
  return (
    <div className="min-h-96 flex flex-col items-center justify-center p-8 text-center">
      {/* Animated spinner */}
      <div className="relative">
        <div className="w-16 h-16 border-4 border-gray-200 border-t-blue-500 rounded-full animate-spin mb-6"></div>
        <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-t-blue-300 rounded-full animate-spin" 
             style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
      </div>

      {/* Loading text */}
      <div className="space-y-3 max-w-sm">
        <h2 className="text-lg font-semibold text-gray-900">
          Generating your professional content...
        </h2>
        <p className="text-sm text-gray-600 leading-relaxed">
          Our AI is crafting a compelling LinkedIn bio and resume bullets tailored to your experience. This usually takes 10-15 seconds.
        </p>
      </div>

      {/* Progress dots */}
      <div className="flex space-x-2 mt-8">
        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce"></div>
        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
        <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
      </div>
    </div>
  )
}

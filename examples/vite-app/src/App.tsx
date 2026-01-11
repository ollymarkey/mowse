import React from 'react';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Mowse Example</h1>
        <p className="mt-2 text-gray-600">
          Press <kbd className="px-2 py-1 bg-gray-200 rounded text-sm font-mono">Cmd+Shift+E</kbd> to toggle the visual editor
        </p>
      </header>
      <main className="space-y-8">
        <section className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Card Component</h2>
          <p className="text-gray-600 mb-4">
            Click on any element to select it and edit its Tailwind classes.
          </p>
          <div className="flex gap-4">
            <button className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors">
              Primary Button
            </button>
            <button className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition-colors">
              Secondary Button
            </button>
          </div>
        </section>

        <section className="grid-cols-3 gap-16 block">
          
            <div className="bg-green-100 p-4 rounded-lg m-4">
          <h3 className="font-medium text-green-800">Green Card</h3>
          <p className="text-green-600 text-sm mt-1">Try changing the padding</p>
        </div>
          <div className="bg-blue-100 p-4 rounded-lg m-4">
          <h3 className="font-medium text-blue-800">Blue Card</h3>
          <p className="text-blue-600 text-sm mt-1">Try changing the rounded</p>
        </div><div className="p-4 rounded-lg border-blue-500 block m-4 bg-orange-600">
              <h3 className="font-medium text-red-800">Red Card</h3>
              <p className="text-red-600 text-sm mt-1">Try changing the colors</p>
            </div>
        </section>

        <section className="bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl p-8 text-white">
          <h2 className="text-3xl font-bold mb-2">Gradient Section</h2>
          <p className="opacity-90">This section has a gradient background</p>
        </section>
      </main>
      <footer className="mt-12 text-center text-gray-500 text-sm">
        Built with Mowse - Visual React Editor
      </footer>
    </div>
  );
}

export default App;

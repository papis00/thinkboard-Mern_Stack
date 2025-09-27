import React from 'react'
import { Link } from 'react-router'
import { FileX, PlusCircle } from 'lucide-react'

const NotesNotFound = () => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center p-8">
      <div className="text-center space-y-6">
        {/* Icon */}
        <div className="flex justify-center">
          <FileX className="w-20 h-20 text-gray-400" />
        </div>
        
        {/* Message */}
        <div className="space-y-3">
          <h3 className="text-2xl font-semibold text-gray-700">
            No Notes Found
          </h3>
          <p className="text-gray-500 max-w-md">
            It looks like you haven't created any notes yet. Start by creating your first note to keep track of your thoughts and ideas.
          </p>
        </div>

        {/* Action Button */}
        <Link 
          to="/create" 
          className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <PlusCircle className="w-5 h-5" />
          Create Your First Note
        </Link>

        {/* Tips */}
        <div className="mt-8 text-sm text-gray-500">
          <h4 className="font-medium mb-2">Quick Tips:</h4>
          <ul className="space-y-1">
            <li>• Use titles that are clear and descriptive</li>
            <li>• Break down long notes into smaller sections</li>
            <li>• Add important details to make notes more useful</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default NotesNotFound
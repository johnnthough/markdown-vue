<script setup>
import { Upload, Save } from 'lucide-vue-next'
import { useMarkdownStore } from '@/stores/markdown'
// Ensure "Utils" matches the capital 'U' in your file structure
import { loadFile, saveFile } from '@/Utils/fileOperations'

// Initialize the central store
const store = useMarkdownStore()

/**
 * Triggered when clicking 'Load File'. 
 * It opens the file picker and updates the store with the file content.
 */
const handleLoad = () => {
  loadFile((newContent) => {
    // This updates the central state, causing Editor and Preview to refresh
    store.content = newContent
  })
}

/**
 * Triggered when clicking 'Save File'.
 * It takes the current text from the store and triggers a browser download.
 */
const handleSave = () => {
  if (!store.content) {
    alert("Editor is empty. Nothing to save!")
    return
  }
  saveFile(store.content)
}
</script>

<template>
  <nav class="bg-white border-b p-4 flex justify-between items-center px-8 shadow-sm">
    <h1 class="text-xl font-bold text-gray-800">Markdown Editor</h1>
    
    <div class="flex gap-3">
      <button 
        @click="handleLoad" 
        class="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition cursor-pointer"
        aria-label="Load Markdown File"
      >
        <Upload :size="18" />
        <span class="hidden sm:inline">Load File</span>
      </button>
      
      <button 
        @click="handleSave" 
        class="flex items-center gap-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition cursor-pointer font-semibold"
        aria-label="Save Markdown File"
      >
        <Save :size="18" />
        <span class="hidden sm:inline">Save File</span>
      </button>
    </div>
  </nav>
</template>
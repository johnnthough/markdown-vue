import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useMarkdownStore = defineStore('markdown', () => {
  // Use a ref so changes are tracked instantly
  const content = ref('# Welcome to Markdown Editor\n\nStart typing...')
  
  return { content }
})
<script setup>
import { Codemirror } from 'vue-codemirror'
import { markdown } from '@codemirror/lang-markdown'
import { oneDark } from '@codemirror/theme-one-dark'
import { useMarkdownStore } from '@/stores/markdown'

const store = useMarkdownStore()
const extensions = [markdown(), oneDark]
</script>

<template>
  <div class="h-full border rounded-xl overflow-hidden bg-[#282c34] flex flex-col">
    <div class="p-4 border-b bg-white">
      <h3 class="font-bold text-gray-800 text-left">Enter Text Here</h3>
    </div>
    <div class="flex-1 overflow-hidden">
      <codemirror
        v-model="store.content"
        :extensions="extensions"
        :autofocus="true"
        style="height: 100%"
      />
    </div>
  </div>
</template>
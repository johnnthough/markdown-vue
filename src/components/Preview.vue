<script setup>
import { computed } from 'vue';
import { useMarkdownStore } from '@/stores/markdown';
import { parseMarkdown } from '@/Utils/markdownParser';

const store = useMarkdownStore();

// This computed property automatically re-runs whenever store.content changes
const renderedHtml = computed(() => {
  return parseMarkdown(store.content);
});
</script>

<template>
  <div class="preview-container border rounded-xl p-6 bg-white overflow-auto shadow-sm h-full">
    <div class="prose prose-slate max-w-none text-left" v-html="renderedHtml"></div>
  </div>
</template>
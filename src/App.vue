<template>
  <div class="min-h-screen bg-gray-100 flex flex-col">
    <Nav />

    <main class="flex-1 p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      <Editor />
      <Preview />
    </main>
  </div>
</template>

<script setup>
// 1. Import the Nav component
import Nav from './components/nav.vue'
import Editor from './components/Editor.vue'
import Preview from './components/Preview.vue'
</script>
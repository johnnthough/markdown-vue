<template>
  <main class="flex-1 p-4 md:p-8 overflow-hidden">
    <div class="max-w-100 mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 h-[calc(100vh-120px)]">
      <section class="flex flex-col h-full overflow-hidden">
        <Editor />
      </section>

      <section class="flex flex-col h-full overflow-hidden">
        <Preview />
      </section>
    </div>
  </main>
</template>
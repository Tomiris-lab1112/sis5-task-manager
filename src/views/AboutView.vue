<template>
  <div class="page-container">
    <div class="eyebrow">ABOUT THE APPLICATION</div>
    <h1>SIS 6 · Task Management + Authorization</h1>
    <p class="page-subtitle">A Vue 3 project built with the technologies from JS Framework Vue lectures.</p>
    <section class="panel about-panel"><h2>How it works</h2><p>Create tasks, assign categories and priorities, mark them as completed, edit, delete, search, and filter. Tasks are stored in your browser using localStorage. A demo login protects the workspace with a Pinia auth store and a token in localStorage. This is a client-side demonstration, not production security.</p><div class="tech-grid"><div><span>01</span><h3>Vue 3</h3><p>Components, directives, reactive state, and Composition API with script setup.</p></div><div><span>02</span><h3>Pinia</h3><p>A centralized task store with state, getters, and CRUD actions.</p></div><div><span>03</span><h3>Ant Design Vue</h3><p>Styled buttons, inputs, forms, modals, tags, progress indicators, and confirmations.</p></div><div><span>04</span><h3>Composables</h3><p>Reusable useTaskFilters() for search, sorting, and status/priority filters.</p></div></div></section>
    <section class="panel about-panel"><h2>Lecture connections</h2><p>Lecture 2: Vue fundamentals · Lecture 3: Components, props and emits · Lecture 4: Computed properties and reactivity · Lecture 5: Vue Router · Lecture 6: Shared state management · Lecture 7: Project structure and CRUD · Lecture 9: UI library components. SIS 6: auth store, login/logout, localStorage token, and route guards.</p></section>
  </div>
</template>

<script setup lang="ts">
const { t } = useI18n()
</script>

<template>
  <section class="grid">
    <div class="card">
      <h1 style="margin:0 0 .5rem 0">{{ t('title') }}</h1>
      <p>{{ t('tagline') }}</p>
      <div style="display:flex; gap:.5rem; margin-top:1rem">
        <NuxtLink class="btn" to="/dashboard">{{ t('dashboard') }}</NuxtLink>
        <a class="btn secondary" href="https://github.com/joeycaughey">GitHub</a>
      </div>
    </div>
    <div class="card">
      <h3>What’s inside</h3>
      <ul>
        <li>Pinia store + composables</li>
        <li>Stripe checkout endpoint</li>
        <li>Signed URL upload endpoint (stub)</li>
        <li>Vitest + Playwright + CI</li>
        <li>i18n (en/fr)</li>
      </ul>
    </div>
  </section>
</template>

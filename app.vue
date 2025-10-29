<template>
  <div>
    <header class="card" style="border:none;border-radius:0">
      <div class="container" style="display:flex;gap:1rem;align-items:center;justify-content:space-between">
        <NuxtLink to="/" class="brand">{{ $t('title') }}</NuxtLink>
        <nav style="display:flex; gap:.75rem">
          <NuxtLink to="/">{{ $t('get_started') }}</NuxtLink>
          <NuxtLink to="/dashboard">{{ $t('dashboard') }}</NuxtLink>
        </nav>
      </div>
    </header>
    <main class="container">
      <NuxtPage />
    </main>
  </div>
</template>

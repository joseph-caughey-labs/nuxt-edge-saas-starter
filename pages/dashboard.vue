<script setup lang="ts">
const user = useUser()
if (!user.value.authed) {
  navigateTo('/?login=1')
}
</script>

<template>
  <section class="grid">
    <div class="card">
      <h2>Welcome, {{ useUser().value.email || 'guest' }}</h2>
      <form method="post" action="/api/stripe/checkout">
        <button class="btn">Start Subscription</button>
      </form>
    </div>
    <div class="card">
      <h3>Upload</h3>
      <form method="post" action="/api/upload">
        <button class="btn secondary">Get Signed URL</button>
      </form>
    </div>
  </section>
</template>

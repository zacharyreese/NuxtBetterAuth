<script setup lang="ts">
import { authClient } from "~/composables/auth-client";

definePageMeta({
  middleware: "auth",
});

const session = authClient.useSession();

async function signOutAndReturnHome() {
  await authClient.signOut({
    fetchOptions: {
      onSuccess: async () => {
        await navigateTo("/", { external: true });
      },
    },
  });
}
</script>

<template>
  <main class="dashboard-page">
    <section class="dashboard-card">
      <p class="eyebrow">Redirect page</p>
      <h1>Dashboard</h1>

      <p v-if="session.isPending" class="description">
        Loading your session...
      </p>

      <template v-else-if="session.data">
        <p class="description">
          You are signed in as <strong>{{ session.data.user.email }}</strong>.
        </p>

        <dl>
          <div>
            <dt>Name</dt>
            <dd>{{ session.data.user.name }}</dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>{{ session.data.user.email }}</dd>
          </div>
          <div>
            <dt>User ID</dt>
            <dd>{{ session.data.user.id }}</dd>
          </div>
        </dl>

        <button type="button" @click="signOutAndReturnHome">
          Sign out
        </button>
      </template>
    </section>
  </main>
</template>

<style scoped>
.dashboard-page {
  align-items: center;
  background: #0f172a;
  color: #e2e8f0;
  display: flex;
  min-height: 100vh;
  /* padding: 2rem; */
}

.dashboard-card {
  background: #111827;
  border: 1px solid #334155;
  border-radius: 1rem;
  box-shadow: 0 20px 45px rgb(0 0 0 / 25%);
  margin: 0 auto;
  max-width: 34rem;
  padding: 2rem;
  width: 100%;
}

.eyebrow {
  color: #93c5fd;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  margin: 0 0 0.5rem;
  text-transform: uppercase;
}

h1 {
  color: white;
  font-size: 2rem;
  margin: 0;
}

.description {
  color: #cbd5e1;
  line-height: 1.5;
  margin: 0.75rem 0 1.5rem;
}

dl {
  display: grid;
  gap: 1rem;
  margin: 0 0 1.5rem;
}

dl div {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 0.75rem;
  padding: 1rem;
}

dt {
  color: #94a3b8;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  margin-bottom: 0.25rem;
  text-transform: uppercase;
}

dd {
  margin: 0;
  overflow-wrap: anywhere;
}

button {
  background: #60a5fa;
  border: 0;
  border-radius: 0.625rem;
  color: #0f172a;
  cursor: pointer;
  font: inherit;
  font-weight: 700;
  padding: 0.75rem 1rem;
}
</style>

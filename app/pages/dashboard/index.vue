<template>
  <main class="dashboard-page">
    <section class="dashboard-card">
      <p class="eyebrow">Redirect page</p>
      <h1>Dashboard</h1>

      <p v-if="!ready" class="description">
        Loading your session...
      </p>

      <template v-else-if="loggedIn && user">
        <p class="description">
          You are signed in as <strong>{{ user.email }}</strong>.
        </p>

        <dl>
          <div>
            <dt>Name</dt>
            <dd>{{ user.name }}</dd>
          </div>
          <div>
            <NuxtInput v-model="userName" id="name-input" minlength="3" />
            <NuxtButton 
            @click="updateName(userName)" 
            color="primary" 
            id="name-update-button"
            trailing-icon="lucide:edit"
            >Update Name</NuxtButton>
          </div>
          <div>
            <dt>Email</dt>
            <dd>{{ user.email }}</dd>
          </div>
          <div>
            <dt>User ID</dt>
            <dd>{{ user.id }}</dd>
          </div>
        </dl>

        <button class="sign-out-button" type="button" @click="signOut()">
          Sign out
        </button>
      </template>
    </section>
  </main>
</template>

<script setup lang="ts">
const toast = useToast();

const { user, loggedIn, ready, signOut, updateUser } = useUserSession();
const userName = ref("");

async function updateName(inputName: string) {
  updateUser({ name: inputName });
  toast.add({
    title: "Name updated",
    description: "Your name has been updated successfully.",
    color: "success",
  });
}
</script>

<style scoped>
.dashboard-page {
  align-items: center;
  color: #24292f;
  display: flex;
  font-family: "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace;
  min-height: 100svh;
  padding: 2rem;
}

.dashboard-card {
  animation: editor-enter 400ms ease-out both;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 0.75rem;
  box-shadow: 0 20px 50px rgb(30 41 59 / 14%);
  margin: 0 auto;
  max-width: 34rem;
  overflow: hidden;
  padding: 4.5rem 2rem 2rem;
  position: relative;
  width: 100%;
}

.dashboard-card::before {
  background: #f1f5f9;
  border-bottom: 1px solid #cbd5e1;
  color: #ef4444;
  content: "●";
  font-size: 0.8rem;
  height: 2.5rem;
  left: 0;
  letter-spacing: 0.35rem;
  line-height: 2.5rem;
  padding-left: 1rem;
  position: absolute;
  text-shadow: 1.15rem 0 #f59e0b, 2.3rem 0 #22c55e;
  top: 0;
  width: 100%;
}

.dashboard-card::after {
  color: #64748b;
  content: "session/dashboard.vue";
  font-size: 0.7rem;
  position: absolute;
  right: 1rem;
  top: 0.85rem;
}

.eyebrow {
  color: #15803d;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  margin: 0 0 0.5rem;
  text-transform: uppercase;
}

.eyebrow::before {
  color: #94a3b8;
  content: "// ";
}

h1 {
  color: #2563eb;
  font-size: 2rem;
  letter-spacing: -0.05em;
  margin: 0;
}

h1::before {
  color: #2563eb;
  content: "class ";
  font-size: 0.75em;
}

.description {
  color: #64748b;
  line-height: 1.5;
  margin: 0.75rem 0 1.5rem;
}

.description strong {
  color: #0369a1;
}

dl {
  display: grid;
  gap: 0;
  margin: 0 0 1.5rem;
  overflow: hidden;
  border: 1px solid #cbd5e1;
  border-radius: 0.5rem;
}

dl div {
  background: #f8fafc;
  padding: 1rem;
}

dl div + div {
  border-top: 1px solid #e2e8f0;
}

dl div:hover {
  background: #f1f5f9;
}

dt {
  color: #2563eb;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  margin-bottom: 0.25rem;
  text-transform: uppercase;
}

dt::before {
  color: #2563eb;
  content: "const ";
  text-transform: lowercase;
}

dd {
  color: #334155;
  margin: 0;
  overflow-wrap: anywhere;
}

dd::before {
  color: #94a3b8;
  content: "↳ ";
}

.sign-out-button {
  background: #ffffff;
  border: 1px solid #fda4af;
  border-radius: 0.375rem;
  color: #be123c;
  cursor: pointer;
  font: inherit;
  font-size: 0.875rem;
  font-weight: 700;
  padding: 0.75rem 1rem;
  transition: background 150ms ease, box-shadow 150ms ease, transform 150ms ease;
}

.sign-out-button::before {
  content: "./";
  color: #e11d48;
}

button:hover {
  background: #fff1f2;
  transform: translateY(-1px);
}

button:focus-visible {
  box-shadow: 0 0 0 3px rgb(225 29 72 / 18%);
  outline: none;
}

@keyframes editor-enter {
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (max-width: 36rem) {
  .dashboard-page {
    padding: 1rem;
  }

  .dashboard-card {
    padding: 4rem 1.25rem 1.5rem;
  }

  h1 {
    font-size: 1.65rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .dashboard-card {
    animation: none;
  }

  button {
    transition: none;
  }
}
</style>

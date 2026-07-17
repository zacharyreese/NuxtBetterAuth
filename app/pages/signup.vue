<script setup lang="ts">
const form = reactive({
  name: "",
  email: "",
  password: "",
});

const signUpEmail = useSignUp("email");
const errorMessage = ref("");

const buttonLabel = "Sign Up";
const isSubmitting = computed(
  () =>
    signUpEmail.status.value === "pending"
);

async function submitAuthForm() {
  errorMessage.value = "";

  await signUpEmail.execute({
    name: form.name,
    email: form.email,
    password: form.password,
  });

  if (signUpEmail.status.value === "error") {
    errorMessage.value = "Failed to create account.";
  }

  return;
}

</script>

<template>
  <main class="auth-page">
    <section class="auth-card">
      <p class="eyebrow">Nuxt Better Auth</p>
      <h1>Sign up</h1>
      <p class="description">
        Use email and password auth, then redirect to the dashboard after a successful session.
      </p>

      <form class="auth-form" @submit.prevent="submitAuthForm">
        <label>
          Name
          <input v-model="form.name" type="text" name="name" autocomplete="name" required>
        </label>

        <label>
          Email
          <input v-model="form.email" type="email" name="email" autocomplete="email" required>
        </label>

        <label>
          Password
          <input
            v-model="form.password"
            type="password"
            name="password"
            :autocomplete="'current-password'"
            minlength="8"
            required
          >
        </label>

        <p v-if="errorMessage" class="error-message">
          {{ errorMessage }}
        </p>

        <button type="submit" :disabled="isSubmitting">
          {{ isSubmitting ? "Please wait..." : buttonLabel }}
        </button>

        <button @click="navigateTo('/')">Sign In</button>
      </form>
    </section>
  </main>
</template>

<style scoped>
.auth-page {
  align-items: center;
  background: darkblue;
  display: flex;
  min-height: 100vh;
  padding: 2rem;
}

.auth-card {
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 1rem;
  box-shadow: 0 20px 45px rgb(15 23 42 / 10%);
  margin: 0 auto;
  max-width: 28rem;
  padding: 2rem;
  width: 100%;
}

.eyebrow {
  color: #2563eb;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  margin: 0 0 0.5rem;
  text-transform: uppercase;
}

h1 {
  color: #0f172a;
  font-size: 2rem;
  margin: 0;
}

.description {
  color: #475569;
  line-height: 1.5;
  margin: 0.75rem 0 1.5rem;
}

.auth-form {
  display: grid;
  gap: 1rem;
}

label {
  color: #334155;
  display: grid;
  font-weight: 600;
  gap: 0.375rem;
}

input {
  border: 1px solid #cbd5e1;
  border-radius: 0.625rem;
  font: inherit;
  padding: 0.75rem 0.875rem;
}

button {
  border: 0;
  border-radius: 0.625rem;
  cursor: pointer;
  font: inherit;
  font-weight: 700;
  padding: 0.75rem 1rem;
}

button[type="submit"] {
  background: #2563eb;
  color: white;
}

button:disabled {
  cursor: not-allowed;
  opacity: 0.65;
}

.mode-button {
  background: transparent;
  color: #2563eb;
  margin-top: 1rem;
  width: 100%;
}

.error-message {
  background: #fef2f2;
  border: 1px solid #fecaca;
  border-radius: 0.625rem;
  color: #b91c1c;
  margin: 0;
  padding: 0.75rem;
}
</style>

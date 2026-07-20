<template>
  <main class="auth-page">
    <section class="auth-card">
      <p class="eyebrow">Nuxt Better Auth</p>
      <h1>Sign in</h1>
      <p class="description">
        Use email and password auth, then redirect to the dashboard after a successful session.
      </p>

      <form class="auth-form" @submit.prevent="submitAuthForm">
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

        <p v-if="verificationNotice" class="notice-message">
          {{ verificationNotice }}
        </p>

        <button
          v-if="needsVerification"
          type="button"
          :disabled="isResending"
          @click="resendVerification"
        >
          {{ isResending ? "Sending..." : "Resend verification email" }}
        </button>

        <button type="submit" :disabled="isSubmitting">
          {{ isSubmitting ? "Please wait..." : buttonLabel }}
        </button>

        <button @click="navigateTo('/signup')">Sign Up</button>
      </form>
    </section>
  </main>
</template>

<script setup lang="ts">
  const form = reactive({
    email: "",
    password: "",
  });

  const signInEmail = useSignIn("email");
  const authClient = useAuthClient();
  const errorMessage = ref("");
  const needsVerification = ref(false);
  const verificationNotice = ref("");
  const isResending = ref(false);
  
  const buttonLabel = "Sign In";
  const isSubmitting = computed(
    () =>
      signInEmail.status.value === "pending"
  );

  async function submitAuthForm() {
    errorMessage.value = "";
    needsVerification.value = false;
    verificationNotice.value = "";

    await signInEmail.execute({
      email: form.email,
      password: form.password,
    });

    if (signInEmail.status.value === "error") {
      if (signInEmail.error.value?.code === "EMAIL_NOT_VERIFIED") {
        needsVerification.value = true;
        errorMessage.value = "Please verify your email before signing in.";
      } else {
        errorMessage.value = "Authentication failed.";
      }
    }

    return;
  }

  async function resendVerification() {
    if (!authClient || !form.email) return;

    isResending.value = true;
    verificationNotice.value = "";

    const { error } = await authClient.sendVerificationEmail({
      email: form.email,
      callbackURL: "/dashboard",
    });

    verificationNotice.value = error
      ? "Could not send the email. Please try again."
      : "Verification email sent. Check your inbox.";
    isResending.value = false;
  }

</script>

<style scoped>
.auth-page {
  align-items: center;
  background-color: #f7f9fc;
  background-image:
    linear-gradient(#dfe5ee 1px, transparent 1px),
    linear-gradient(90deg, #dfe5ee 1px, transparent 1px);
  background-size: 24px 24px;
  color: #24292f;
  display: flex;
  font-family: "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace;
  min-height: 100svh;
  padding: 2rem;
}

.auth-card {
  animation: editor-enter 400ms ease-out both;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 0.75rem;
  box-shadow: 0 20px 50px rgb(30 41 59 / 14%);
  margin: 0 auto;
  max-width: 28rem;
  overflow: hidden;
  padding: 4.5rem 2rem 2rem;
  position: relative;
  width: 100%;
}

.auth-card::before {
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

.auth-card::after {
  color: #64748b;
  content: "auth/sign-in.vue";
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
  content: "// ";
  color: #94a3b8;
}

h1 {
  color: #2563eb;
  font-size: 2rem;
  letter-spacing: -0.05em;
  margin: 0;
}

.description {
  color: #64748b;
  line-height: 1.5;
  margin: 0.75rem 0 1.5rem;
}

.auth-form {
  display: grid;
  gap: 1.1rem;
}

label {
  color: #475569;
  display: grid;
  font-size: 0.8rem;
  font-weight: 700;
  gap: 0.375rem;
  position: relative;
  text-indent: 1.25rem;
}

label::before {
  color: #2563eb;
  content: "> ";
  left: 0;
  position: absolute;
  text-indent: 0;
  top: 0;
}

input {
  background: #f8fafc;
  border: 1px solid #cbd5e1;
  border-radius: 0.375rem;
  color: #0f172a;
  font: inherit;
  outline: none;
  padding: 0.75rem 0.875rem;
  text-indent: 0;
  transition: border-color 150ms ease, box-shadow 150ms ease, background 150ms ease;
}

input:hover {
  border-color: #94a3b8;
}

input:focus {
  background: #ffffff;
  border-color: #2563eb;
  box-shadow: 0 0 0 3px rgb(37 99 235 / 14%);
}

button {
  border: 1px solid transparent;
  border-radius: 0.375rem;
  cursor: pointer;
  font: inherit;
  font-size: 0.875rem;
  font-weight: 700;
  padding: 0.75rem 1rem;
  transition: background 150ms ease, border-color 150ms ease, box-shadow 150ms ease, transform 150ms ease;
}

button:hover:not(:disabled) {
  transform: translateY(-1px);
}

button:focus-visible {
  box-shadow: 0 0 0 3px rgb(37 99 235 / 20%);
  outline: none;
}

button[type="submit"] {
  background: #2563eb;
  border-color: #1d4ed8;
  color: #ffffff;
}

button[type="submit"]:hover:not(:disabled) {
  background: #1d4ed8;
}

button:not([type="submit"]) {
  background: #ffffff;
  border-color: #cbd5e1;
  color: #475569;
}

button:not([type="submit"]):hover {
  background: #f1f5f9;
  border-color: #94a3b8;
}

button:disabled {
  cursor: not-allowed;
  opacity: 0.65;
}

.error-message {
  background: #fff1f2;
  border: 1px solid #fda4af;
  border-left: 3px solid #e11d48;
  border-radius: 0.375rem;
  color: #9f1239;
  font-size: 0.8rem;
  margin: 0;
  padding: 0.75rem;
}

.error-message::before {
  content: "Error: ";
  font-weight: 700;
}

.notice-message {
  background: #f0fdf4;
  border: 1px solid #86efac;
  border-left: 3px solid #16a34a;
  border-radius: 0.375rem;
  color: #166534;
  font-size: 0.8rem;
  margin: 0;
  padding: 0.75rem;
}

.notice-message::before {
  content: "Info: ";
  font-weight: 700;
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
  .auth-page {
    padding: 1rem;
  }

  .auth-card {
    padding: 4rem 1.25rem 1.5rem;
  }

  h1 {
    font-size: 1.65rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .auth-card {
    animation: none;
  }

  button,
  input {
    transition: none;
  }
}
</style>

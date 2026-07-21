<template>
    <div class="update-name-container">
        <NuxtInput id="name-input" v-model="userName" />

        <NuxtButton
            id="name-update-button"
            color="primary"
            trailing-icon="lucide:edit"
            :disabled="userName.trim().length < 3"
            @click="updateName(userName)">
            Update Name
        </NuxtButton>
    </div>
</template>

<script setup lang="ts">
const toast = useToast();

const { updateUser } = useUserSession();
const userName = ref("");

async function updateName(inputName: string) {
  const name = inputName.trim();

  if (name.length < 3) {
    toast.add({
      title: "Invalid name",
      description: "Name must contain at least 3 characters.",
      color: "error",
    });
    return;
  }

  try {
    await updateUser({ name });
    userName.value = "";

    toast.add({
      title: "Name updated",
      description: "Your name has been updated successfully.",
      color: "success",
    });
  } catch (error) {
    toast.add({
      title: "Unable to update name",
      description:
        error instanceof Error ? error.message : "Please try again.",
      color: "error",
    });
  }
}
</script>

<style scoped>

.update-name-container {
    display: flex;
    gap: 1rem;
}
</style>
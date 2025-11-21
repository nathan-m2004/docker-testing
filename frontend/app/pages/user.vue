<script setup lang="ts">

const { user } = useAuth()
const toast = useToast()
const { logout, deleteUser } = useAuth()

const loaded = ref(false)

onMounted(() => {
    loaded.value = true
})

async function handleDeleteUser() {
    if (!loaded.value) return
    loaded.value = false
    try {
        await deleteUser()
    } catch (error) {
        console.error(error)
    } finally {
        loaded.value = true
    }
}

async function handleLogout() {
    try {
        loaded.value = true
        await logout()
    } catch (error) {
        console.error(error)
    } finally {
        loaded.value = false
    }
}

// 2. Generate a unique avatar based on the email (Deterministic)
const avatarUrl = computed(() => {
    const seed = user.value?.email || 'default'
    return `https://api.dicebear.com/9.x/notionists/svg?seed=${seed}&backgroundColor=e5e7eb`
})

// 3. Add Utility to the ID
const copyId = () => {
    if (!user.value?.id) return
    navigator.clipboard.writeText(user.value.id)
    toast.add({ title: 'ID Copied', icon: 'i-heroicons-check-circle', color: 'primary' })
}
</script>

<template>
    <UMain class="h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">

        <UContainer class="max-w-lg w-full relative z-10">
            <UCard class="overflow-hidden">

                <div class="mt-5 relative">
                    <div class="absolute -bottom-12 left-1/2 -translate-x-1/2">
                        <UAvatar :src="avatarUrl" size="3xl"
                            class="ring-4 ring-white dark:ring-gray-900 bg-white dark:bg-gray-800 shadow-lg" />
                    </div>
                </div>

                <div class="pt-14 pb-8 px-6 text-center space-y-6">

                    <div>
                        <div
                            class="flex items-center justify-center gap-2 mt-1 text-gray-500 dark:text-gray-400 text-sm">
                            <UIcon name="i-heroicons-envelope" />
                            <span>{{ user?.email }}</span>
                        </div>
                    </div>

                    <USeparator label="Credentials" />

                    <div class="bg-gray-100 dark:bg-gray-800/50 rounded-lg p-5 flex items-center justify-between group">
                        <div class="text-left overflow-hidden">
                            <p class="text-xs font-medium text-gray-500 uppercase tracking-wider">User ID</p>
                            <p class="text-sm font-mono text-gray-700 dark:text-gray-300 truncate max-w-[180px]">
                                {{ user?.id }}
                            </p>
                        </div>
                        <UTooltip text="Copy ID">
                            <UButton icon="i-heroicons-document-duplicate" color="info" variant="ghost" size="md"
                                @click="copyId" />
                        </UTooltip>
                    </div>
                </div>

                <div class="flex gap-5">
                    <UButton color="warning" @click="handleLogout" block :disabled="!loaded" :loading="!loaded">
                        {{ loaded ? 'Logout' : 'Loading...' }}
                    </UButton>

                    <UModal title="Are you sure?">
                        <UButton color="error" label="Open" block>
                            Delete Account
                        </UButton>

                        <template #body>
                            <p class="mb-5">This action will delete all your account information permanently</p>
                            <div class="flex gap-5">
                                <UButton color="error" @click="handleDeleteUser" block :disabled="!loaded"
                                    :loading="!loaded">
                                    {{ loaded ? 'Continue' : 'Loading...' }}
                                </UButton>
                            </div>
                        </template>
                    </UModal>
                </div>
            </UCard>
        </UContainer>
    </UMain>
</template>

<style>
@import "tailwindcss";
@import "@nuxt/ui";
</style>
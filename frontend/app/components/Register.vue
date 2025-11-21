<script setup lang="ts">
import type { FormSubmitEvent } from '@nuxt/ui'
import type { PasswordValidation } from "#imports"
import type { ApiResponse } from '#imports'
import { ErrorHandling } from '#imports'
import { passwordSchema } from "~/utils/PasswordValidation"
const { user } = useAuth()

const state = reactive({
    email: '',
    password: ''
})

const loaded = ref(false)

onMounted(() => {
    loaded.value = true
})


const toast = useToast()

async function onSubmit(event: FormSubmitEvent<PasswordValidation>) {
    if (!loaded.value) return
    loaded.value = false

    try {
        const response: ApiResponse = await $fetch('/api/register', {
            method: 'POST',
            body: { email: state.email, password: state.password }
        })

        user.value = response.user
        toast.add({ title: "Success", description: response.message, color: "success" })

        await navigateTo("/user", { replace: true })
    } catch (error) {
        toast.add({ title: "Fail", description: ErrorHandling(error), color: "error" })
    } finally {
        loaded.value = true
    }
}

const requirements = computed(() => [
    {
        label: "Be at least 8 characters long",
        met: state.password.length >= 8
    },
    {
        label: "Contain a number",
        met: /[0-9]/.test(state.password)
    },
    {
        label: "Contain an uppercase letter.",
        met: /[A-Z]/.test(state.password)
    },
    {
        label: "Contain an lowercase letter.",
        met: /[a-z]/.test(state.password)
    },
    {
        label: "Contain a special character.",
        met: /[^a-zA-Z0-9]/.test(state.password)
    },
])

</script>

<template>
    <UMain class="space-y-4 h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <UContainer class="max-w-2xl w-full">
            <UCard>
                <template #header>
                    <div class="flex gap-4 justify-center items-center">
                        <UIcon name="hugeicons:3rd-bracket-circle" class="size-6" />
                        <p> Register into Docker Testing</p>
                    </div>
                </template>

                <div class="flex gap-5">
                    <UForm :schema="passwordSchema" :state="state" class="space-y-4" @submit="onSubmit">
                        <UFormField label="Email" name="email">
                            <UInput v-model="state.email" />
                        </UFormField>

                        <UFormField label="Password" name="password">
                            <UInput v-model="state.password" type="password" />
                        </UFormField>

                        <UButton type="submit" :disabled="!loaded" :loading="!loaded" block>
                            {{ loaded ? 'Submit' : 'Loading...' }}
                        </UButton>
                    </UForm>

                    <USeparator orientation="vertical" class="h-auto" />

                    <div class="mx-auto">
                        <p class="font-medium text-gray-500 dark:text-gray-400 mb-2">Password must:</p>
                        <div class="flex items-center gap-2 transition-colors duration-200"
                            v-for="(requirement, index) in requirements" :key="index"
                            :class="requirement.met ? 'text-green-500' : 'text-gray-400'">
                            <UIcon
                                :name="requirement.met ? 'i-heroicons-check-circle-20-solid' : 'i-heroicons-x-circle-20-solid'"
                                class="size-4" />
                            <span>{{ requirement.label }}</span>
                        </div>
                    </div>
                </div>

                <template #footer>
                    <div class="text-center">
                        <ULink to="/" active-class="text-primary"
                            inactive-class="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
                            Login here
                        </ULink>
                    </div>
                </template>
            </UCard>

        </UContainer>
    </UMain>
</template>

<style>
@import "tailwindcss";
@import "@nuxt/ui";
</style>
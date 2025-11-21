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
        const response: ApiResponse = await $fetch('/api/login', {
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

</script>

<template>
    <UMain class="h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <UContainer class="max-w-md w-full">
            <UCard>
                <template #header>
                    <div class="flex gap-4 justify-center items-center">
                        <UIcon name="hugeicons:3rd-bracket-circle" mode="css" class="size-6" />
                        <p class="font-semibold">Login into Docker Testing</p>
                    </div>
                </template>

                <UForm :schema="passwordSchema" :state="state" class="space-y-4" @submit="onSubmit">
                    <UFormField label="Email" name="email">
                        <UInput v-model="state.email" class="w-full" />
                    </UFormField>

                    <UFormField label="Password" name="password">
                        <UInput v-model="state.password" type="password" class="w-full" />
                    </UFormField>

                    <UButton type="submit" :disabled="!loaded" :loading="!loaded" block>
                        {{ loaded ? 'Submit' : 'Loading...' }}
                    </UButton>
                </UForm>

                <template #footer>
                    <div class="text-center">
                        <ULink to="/register" active-class="text-primary"
                            inactive-class="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
                            Register here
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
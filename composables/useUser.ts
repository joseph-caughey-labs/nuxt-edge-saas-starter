import { ref } from 'vue'

type User = { authed: boolean; email?: string }
const state = ref<User>({ authed: true, email: 'user@example.com' }) // demo: set true

export function useUser() {
  return state
}

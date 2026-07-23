<script setup>
import { ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { fetchComments, postComment } from '@/services/api'
import { useAuth } from '@/stores/auth'

const props = defineProps({
  articleId: { type: [String, Number], required: true },
})

const { user, isLoggedIn } = useAuth()
const route = useRoute()

const comments = ref([])
const draft = ref('')
const loading = ref(true)
const sending = ref(false)
const error = ref('')

const formatDate = (iso) =>
  new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(iso))

async function load(id) {
  loading.value = true
  try {
    comments.value = await fetchComments(id)
  } catch (e) {
    error.value = e.message
  } finally {
    loading.value = false
  }
}

async function send() {
  if (!draft.value.trim()) return
  sending.value = true
  error.value = ''
  try {
    const author = `${user.value.firstName} ${user.value.lastName?.charAt(0) || ''}.`.trim()
    const comment = await postComment(props.articleId, { author, body: draft.value.trim() })
    comments.value = [...comments.value, comment]
    draft.value = ''
  } catch (e) {
    error.value = e.message
  } finally {
    sending.value = false
  }
}

watch(() => props.articleId, load, { immediate: true })
</script>

<template>
  <section class="comments">
    <h2 class="comments__title">
      Comments
      <span class="comments__count">{{ comments.length }}</span>
    </h2>

    <p v-if="loading" class="state">Loading comments…</p>

    <ul v-else-if="comments.length" class="thread">
      <li v-for="comment in comments" :key="comment.id" class="comment">
        <p class="comment__head">
          <span class="comment__author">{{ comment.author }}</span>
          <span>{{ formatDate(comment.date) }}</span>
        </p>
        <p class="comment__body">{{ comment.body }}</p>
      </li>
    </ul>

    <p v-else class="state">No one has replied yet. Start the conversation.</p>

    <form v-if="isLoggedIn" class="form" @submit.prevent="send">
      <label class="eyebrow" for="draft">Your comment</label>
      <textarea id="draft" v-model="draft" rows="4" placeholder="Share your reaction…"></textarea>
      <p v-if="error" class="alert">{{ error }}</p>
      <button class="btn" type="submit" :disabled="sending || !draft.trim()">
        {{ sending ? 'Posting…' : 'Post comment' }}
      </button>
    </form>

    <p v-else class="notice">
      Comments are open to club members.
      <RouterLink :to="{ name: 'auth', query: { next: route.fullPath } }">Log in</RouterLink>
    </p>
  </section>
</template>

<style scoped>
.comments {
  margin-top: 64px;
  border-top: 3px solid var(--ink);
  padding-top: 26px;
}

.comments__title {
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  gap: 12px;
}

.comments__count {
  font-family: var(--data);
  font-size: 0.8rem;
  background: var(--ink);
  color: var(--lemon);
  padding: 3px 9px;
  border-radius: 999px;
}

.thread {
  list-style: none;
  padding: 0;
  margin: 26px 0 34px;
}

.comment {
  padding: 18px 0;
  border-bottom: 1px solid var(--rule);
}

.comment__head {
  display: flex;
  gap: 14px;
  flex-wrap: wrap;
  font-family: var(--data);
  font-size: 0.7rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: var(--ink-soft);
  margin-bottom: 8px;
}

.comment__author {
  color: var(--ink);
  border-bottom: 3px solid var(--lemon);
}

.form {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}

textarea {
  width: 100%;
  border: 2px solid var(--ink);
  border-radius: var(--radius);
  background: transparent;
  padding: 14px;
  font-family: var(--body);
  font-size: 1rem;
  resize: vertical;
}

textarea:focus {
  outline: none;
  border-color: var(--azure);
}

.notice a {
  font-weight: 700;
  color: var(--azure);
  border-bottom: 2px solid var(--lemon);
}

.state {
  padding: 26px 0;
  font-family: var(--data);
  font-size: 0.8rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--ink-soft);
}
</style>
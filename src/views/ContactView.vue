<script setup lang="ts">
import { ref } from 'vue'

const name = ref('')
const email = ref('')
const message = ref('')
const errors = ref({
  name: '',
  email: '',
  message: ''
})
const submitted = ref(false)

const validateEmail = (email: string) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

const handleSubmit = () => {
  errors.value = {
    name: '',
    email: '',
    message: ''
  }

  let isValid = true

  if (!name.value.trim()) {
    errors.value.name = 'Name is required'
    isValid = false
  }

  if (!email.value.trim()) {
    errors.value.email = 'Email is required'
    isValid = false
  } else if (!validateEmail(email.value)) {
    errors.value.email = 'Invalid email format'
    isValid = false
  }

  if (!message.value.trim()) {
    errors.value.message = 'Message is required'
    isValid = false
  }

  if (isValid) {
    console.log('Form submitted:', {
      name: name.value,
      email: email.value,
      message: message.value
    })
    submitted.value = true
    // Reset form
    name.value = ''
    email.value = ''
    message.value = ''
  }
}
</script>

<template>
  <div class="contact-view">
    <h1>Contact Us</h1>
    <div v-if="submitted" class="success-message" role="alert">
      Thank you! Your message has been sent.
    </div>
    <form @submit.prevent="handleSubmit" novalidate>
      <div class="form-group">
        <label for="name">Name:</label>
        <input
          id="name"
          v-model="name"
          type="text"
          :class="{ 'error-border': errors.name }"
        />
        <span v-if="errors.name" class="error-text">{{ errors.name }}</span>
      </div>

      <div class="form-group">
        <label for="email">Email:</label>
        <input
          id="email"
          v-model="email"
          type="email"
          :class="{ 'error-border': errors.email }"
        />
        <span v-if="errors.email" class="error-text">{{ errors.email }}</span>
      </div>

      <div class="form-group">
        <label for="message">Message:</label>
        <textarea
          id="message"
          v-model="message"
          :class="{ 'error-border': errors.message }"
        ></textarea>
        <span v-if="errors.message" class="error-text">{{ errors.message }}</span>
      </div>

      <button type="submit">Send Message</button>
    </form>
  </div>
</template>

<style scoped>
.contact-view {
  max-width: 500px;
  margin: 0 auto;
  padding: 2rem;
}

.form-group {
  margin-bottom: 1.5rem;
  display: flex;
  flex-direction: column;
}

label {
  margin-bottom: 0.5rem;
  font-weight: bold;
}

input, textarea {
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.error-border {
  border-color: red;
}

.error-text {
  color: red;
  font-size: 0.875rem;
  margin-top: 0.25rem;
}

.success-message {
  background-color: #d4edda;
  color: #155724;
  padding: 1rem;
  border-radius: 4px;
  margin-bottom: 1.5rem;
}

button {
  padding: 0.75rem 1.5rem;
  background-color: #42b883;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 1rem;
}

button:hover {
  background-color: #3aa876;
}
</style>

<script setup lang="ts">
import { ref, reactive } from 'vue'

const form = reactive({
  name: '',
  email: '',
  message: ''
})

const errors = reactive({
  name: '',
  email: '',
  message: ''
})

const submitted = ref(false)

const validateEmail = (email: string) => {
  return String(email)
    .toLowerCase()
    .match(
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    )
}

const handleSubmit = () => {
  errors.name = !form.name ? 'Name is required' : ''
  errors.email = !form.email ? 'Email is required' : (!validateEmail(form.email) ? 'Invalid email format' : '')
  errors.message = !form.message ? 'Message is required' : ''

  if (!errors.name && !errors.email && !errors.message) {
    submitted.value = true
    console.log('Form submitted:', form)
    // Clear form
    form.name = ''
    form.email = ''
    form.message = ''
  }
}
</script>

<template>
  <div class="contact">
    <h2>Contact Us</h2>
    <div v-if="submitted" class="success-message">
      <p>Thank you! Your message has been sent successfully.</p>
      <button @click="submitted = false">Send another message</button>
    </div>
    <form v-else @submit.prevent="handleSubmit" novalidate>
      <div class="form-group">
        <label for="name">Name:</label>
        <input 
          type="text" 
          id="name" 
          v-model="form.name" 
          :class="{ 'error-input': errors.name }"
        />
        <span v-if="errors.name" class="error-text">{{ errors.name }}</span>
      </div>

      <div class="form-group">
        <label for="email">Email:</label>
        <input 
          type="email" 
          id="email" 
          v-model="form.email" 
          :class="{ 'error-input': errors.email }"
        />
        <span v-if="errors.email" class="error-text">{{ errors.email }}</span>
      </div>

      <div class="form-group">
        <label for="message">Message:</label>
        <textarea 
          id="message" 
          v-model="form.message" 
          :class="{ 'error-input': errors.message }"
        ></textarea>
        <span v-if="errors.message" class="error-text">{{ errors.message }}</span>
      </div>

      <button type="submit">Submit</button>
    </form>
  </div>
</template>

<style scoped>
.contact {
  max-width: 500px;
  margin: 2rem auto;
  padding: 1rem;
  border: 1px solid #ddd;
  border-radius: 8px;
}

.form-group {
  margin-bottom: 1.5rem;
  text-align: left;
}

label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: bold;
}

input, textarea {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  box-sizing: border-box;
}

.error-input {
  border-color: #ff4d4f;
}

.error-text {
  color: #ff4d4f;
  font-size: 0.85rem;
  margin-top: 0.25rem;
  display: block;
}

.success-message {
  padding: 1rem;
  background-color: #f6ffed;
  border: 1px solid #b7eb8f;
  border-radius: 4px;
  color: #52c41a;
}

button {
  background-color: #42b883;
  color: white;
  padding: 0.6rem 1.2rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
}

button:hover {
  background-color: #3aa876;
}
</style>

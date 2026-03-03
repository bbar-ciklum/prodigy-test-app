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
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

const handleSubmit = () => {
  let isValid = true
  
  // Reset errors
  errors.name = ''
  errors.email = ''
  errors.message = ''

  if (!form.name.trim()) {
    errors.name = 'Name is required'
    isValid = false
  }

  if (!form.email.trim()) {
    errors.email = 'Email is required'
    isValid = false
  } else if (!validateEmail(form.email)) {
    errors.email = 'Invalid email format'
    isValid = false
  }

  if (!form.message.trim()) {
    errors.message = 'Message is required'
    isValid = false
  }

  if (isValid) {
    console.log('Form submitted:', form)
    submitted.value = true
    // Reset form
    form.name = ''
    form.email = ''
    form.message = ''
  }
}
</script>

<template>
  <div class="contact-view">
    <h1>Contact Us</h1>
    
    <div v-if="submitted" class="success-message" role="alert">
      <p>Thank you for your message! We'll get back to you soon.</p>
      <button @click="submitted = false">Send another message</button>
    </div>

    <form v-else @submit.prevent="handleSubmit" novalidate>
      <div class="form-group">
        <label for="name">Name</label>
        <input 
          id="name" 
          v-model="form.name" 
          type="text" 
          :class="{ 'is-invalid': errors.name }"
          aria-required="true"
        />
        <span v-if="errors.name" class="error-text">{{ errors.name }}</span>
      </div>

      <div class="form-group">
        <label for="email">Email</label>
        <input 
          id="email" 
          v-model="form.email" 
          type="email" 
          :class="{ 'is-invalid': errors.email }"
          aria-required="true"
        />
        <span v-if="errors.email" class="error-text">{{ errors.email }}</span>
      </div>

      <div class="form-group">
        <label for="message">Message</label>
        <textarea 
          id="message" 
          v-model="form.message" 
          :class="{ 'is-invalid': errors.message }"
          aria-required="true"
        ></textarea>
        <span v-if="errors.message" class="error-text">{{ errors.message }}</span>
      </div>

      <button type="submit">Submit</button>
    </form>
  </div>
</template>

<style scoped>
.contact-view {
  max-width: 600px;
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

textarea {
  min-height: 150px;
}

.is-invalid {
  border-color: #ff4d4f;
}

.error-text {
  color: #ff4d4f;
  font-size: 0.875rem;
  margin-top: 0.25rem;
}

.success-message {
  background-color: #f6ffed;
  border: 1px solid #b7eb8f;
  padding: 1rem;
  border-radius: 4px;
  text-align: center;
}

button {
  padding: 0.5rem 1rem;
  background-color: #42b883;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
}

button:hover {
  background-color: #3aa876;
}
</style>

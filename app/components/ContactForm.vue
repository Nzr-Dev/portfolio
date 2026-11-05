<template>
  <section 
    id="contact" 
    class="section" 
    role="region"
    aria-labelledby="contact-heading"
  >
    <div class="section__container">
      <h2 id="contact-heading" class="section__title contact-title">
        {{ texts.contact.title }}
      </h2>
      
      <div class="contact-card">
        <form 
          class="contact-form" 
          @submit.prevent="handleSubmit"
          novalidate
        >

          <div class="form-group">
            <label for="name" class="form-label">
              {{ texts.contact.form.name }}
            </label>
            <input
              id="name"
              v-model="form.name"
              type="text"
              class="form-input"
              :class="{ 'error': errors.name }"
              required
              :aria-invalid="errors.name ? 'true' : 'false'"
              :aria-describedby="errors.name ? 'name-error' : undefined"
              @blur="validateField('name')"
            />
            <span 
              v-if="errors.name" 
              id="name-error" 
              class="error-message"
              role="alert"
            >
              {{ errors.name }}
            </span>
          </div>
          
          <div class="form-group">
            <label for="email" class="form-label">
              {{ texts.contact.form.email }}
            </label>
            <input
              id="email"
              v-model="form.email"
              type="email"
              class="form-input"
              :class="{ 'error': errors.email }"
              required
              :aria-invalid="errors.email ? 'true' : 'false'"
              :aria-describedby="errors.email ? 'email-error' : undefined"
              @blur="validateField('email')"
            />
            <span 
              v-if="errors.email" 
              id="email-error" 
              class="error-message"
              role="alert"
            >
              {{ errors.email }}
            </span>
          </div>
          
          <div class="form-group">
            <label for="message" class="form-label">
              {{ texts.contact.form.message }}
            </label>
            <textarea
              id="message"
              v-model="form.message"
              rows="4"
              class="form-textarea"
              :class="{ 'error': errors.message }"
              required
              :aria-invalid="errors.message ? 'true' : 'false'"
              :aria-describedby="errors.message ? 'message-error' : undefined"
              @blur="validateField('message')"
            ></textarea>
            <span 
              v-if="errors.message" 
              id="message-error" 
              class="error-message"
              role="alert"
            >
              {{ errors.message }}
            </span>
          </div>
          
          <button 
            type="submit" 
            class="btn btn--primary btn--full"
            :disabled="isSubmitting"
          >
            <span v-if="isSubmitting">Enviando...</span>
            <span v-else>{{ texts.contact.form.button }}</span>
          </button>
          
          <div 
            v-if="submitMessage" 
            class="submit-message"
            :class="{ 'error': submitError }"
            role="alert"
          >
            {{ submitMessage }}
          </div>
        </form>
        
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useTexts } from '@/composables/useTexts'

const texts = useTexts()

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

const isSubmitting = ref(false)
const submitMessage = ref('')
const submitError = ref(false)

const validateField = (field: keyof typeof errors) => {
  const value = form[field].trim()
  
  switch (field) {
    case 'name':
      errors.name = value.length < 2 ? 'El nombre debe tener al menos 2 caracteres.' : ''
      break
    case 'email':
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      errors.email = !emailRegex.test(value) ? 'Introduce un email válido.' : ''
      break
    case 'message':
      errors.message = value.length < 10 ? 'El mensaje debe tener al menos 10 caracteres.' : ''
      break
  }
}

const validateForm = (): boolean => {
  validateField('name')
  validateField('email')
  validateField('message')
  
  return !errors.name && !errors.email && !errors.message
}

const handleSubmit = async () => {
  if (!validateForm()) {
    submitMessage.value = 'Por favor, corrige los errores anteriores.'
    submitError.value = true
    return
  }

  isSubmitting.value = true
  submitMessage.value = ''
  submitError.value = false

  try {
    const response = await fetch('https://formsubmit.co/ajax/nzr.dev.contact@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
      },
      body: JSON.stringify({
        name: form.name.trim(),
        email: form.email.trim(),
        message: form.message.trim(),
        _subject: `Nuevo mensaje de ${form.name.trim()}`,
        _replyto: form.email.trim(),
        _template: 'table'
      })
    })

    const result = await response.json() as { success?: boolean | string }
    if (!response.ok || (result.success !== true && result.success !== 'true')) {
      throw new Error('El servicio de correo rechazó el envío.')
    }

    submitMessage.value = '¡Mensaje enviado! Te responderé lo antes posible.'
    form.name = ''
    form.email = ''
    form.message = ''
    errors.name = ''
    errors.email = ''
    errors.message = ''
  } catch (error) {
    submitMessage.value = 'No se pudo enviar el mensaje. Comprueba tu conexión e inténtalo de nuevo.'
    submitError.value = true
  } finally {
    isSubmitting.value = false
  }
}
</script>

<style scoped lang="scss">
@import "@/assets/scss/variables";
@import "@/assets/scss/mixins";

.contact-title {
  font-weight: 800;
}

.contact-card {
  @include card-style;
  max-width: 600px;
  margin: 0 auto;
  border: 2px solid var(--accent-color);
  box-shadow: 0 0 10px var(--accent-color);
}

.contact-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.form-group {
  display: flex;
  flex-direction: column;
}

.form-label {
  font-size: 0.9rem;
  color: var(--text-color); 
  margin-bottom: 0.5rem;
  font-weight: 500;
}

.form-input,
.form-textarea {
  padding: 0.75rem;
  border: 1px solid var(--card-color);
  border-radius: 0.5rem;
  background: var(--bg-color);
  color: var(--text-color);
  font-size: 1rem;
  transition: var(--transition);
  font-family: inherit;

  &:focus {
    outline: none;
    border-color: var(--accent-color);
    box-shadow: 0 0 0 3px rgba(100, 255, 218, 0.1);
  }

  &.error {
    border-color: #e53e3e;
    box-shadow: 0 0 0 3px rgba(229, 62, 62, 0.1);
  }
}

.form-textarea {
  resize: vertical;
  min-height: 120px;
}

.btn--full {
  width: 100%;
}

.error-message {
  color: #e53e3e;
  font-size: 0.875rem;
  margin-top: 0.25rem;
  display: block;
}

.submit-message {
  margin-top: 1rem;
  padding: 0.75rem;
  border-radius: 0.5rem;
  text-align: center;
  font-weight: 500;
  
  &.error {
    background: rgba(229, 62, 62, 0.1);
    color: #e53e3e;
  }
  
  &:not(.error) {
    background: rgba(72, 187, 120, 0.1);
    color: #48bb78;
  }
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
</style>
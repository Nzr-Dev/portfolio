<template>
  <footer ref="footerElement" class="footer">
    <div
      v-if="!footerVisible"
      class="footer__viewport-glow"
      aria-hidden="true"
    ></div>
    <div class="footer__container">
      <p class="footer__copyright">
        {{ texts.footer.copyright }}
      </p>
      <a 
        href="#home" 
        class="footer__button"
        :aria-label="texts.footer.backToTop"
      >
        <span class="footer__button-text">Volver arriba</span>
        <svg class="footer__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7" />
        </svg>
      </a>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { useTexts } from '@/composables/useTexts'

const texts = useTexts()
const footerElement = ref<HTMLElement | null>(null)
const footerVisible = ref(false)
let footerObserver: IntersectionObserver | undefined

onMounted(() => {
  if (!footerElement.value) return

  footerObserver = new IntersectionObserver((entries) => {
    const [entry] = entries
    if (entry) footerVisible.value = entry.isIntersecting
  })
  footerObserver.observe(footerElement.value)
})

onUnmounted(() => footerObserver?.disconnect())
</script>

<style scoped lang="scss">
@import "@/assets/scss/variables";
@import "@/assets/scss/mixins";

.footer {
  @include card-style;
  position: relative;
  border-radius: 0;
  --shadow-breathe-start: var(--shadow-footer);
  --shadow-breathe-peak: 0 -7px 14px -4px var(--accent-color),
    0 -12px 26px -8px var(--accent-color);
  box-shadow: var(--shadow-footer);
  animation: shared-shadow-breathe 3s ease-in-out infinite;
  text-align: center;
  margin-top: 2rem;
  padding: 1.5rem;

  &__container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 1rem;
  }

  &__viewport-glow {
    position: fixed;
    right: 0;
    bottom: -63px;
    left: 0;
    height: 64px;
    box-shadow: var(--shadow-footer);
    pointer-events: none;
    z-index: 999;
  }

  &__copyright {
    color: var(--text-color);
    margin: 0;
    font-size: 0.9rem;
    order: 1;
  }

  &__button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    padding: 0.5rem 1.5rem;
    border-radius: var(--border-radius);
    background: var(--accent-color);
    color: var(--bg-color);
    transition: var(--transition);
    text-decoration: none;
    border: 2px solid transparent;
    font-weight: 600;
    font-size: 0.85rem;
    order: 2; 

    &:hover {
      @include neon-shadow;
      transform: translateY(-2px);
      border-color: var(--accent-color);
    }

    &:focus {
      outline: none;
      @include neon-shadow;
    }
  }

  &__button-text {
    display: inline-block;
  }

  &__icon {
    width: 1rem;
    height: 1rem;
    stroke: currentColor;
  }
}

@media (min-width: 768px) {
  .footer {
    &__container {
      flex-direction: column; 
      justify-content: center;
      text-align: center;
    }
  }
}
</style>
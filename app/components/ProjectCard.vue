<template>
  <article 
    class="project-card"
    role="article"
    :aria-labelledby="`project-title-${index}`"
  >
    <div 
      class="project-card__image"
      :style="{ backgroundImage: `url(${image})` }"
      role="img"
      :aria-label="`${texts.common.projects.imageAltPrefix} ${title}`"
    ></div>
    
    <div class="project-card__content">
      <div class="project-card__header">
        <h3 :id="`project-title-${index}`" class="project-card__title">
          {{ title }}
        </h3>
        <div class="project-card__actions">
          <a 
            :href="liveUrl" 
            class="btn btn--primary"
            :target="target"
            :rel="target === '_blank' ? 'noopener noreferrer' : undefined"
            :aria-label="`${texts.common.projects.liveLinkLabel}: ${title}`"
          >
            {{ buttonText }}
          </a>
        </div>
      </div>
      
      <p class="project-card__description">{{ description }}</p>
      <p v-if="technologies" class="project-card__technologies">
        <strong class="project-card__technologies-label">{{ texts.common.projects.technologiesLabel }}:</strong>
        {{ technologies }}
      </p>
    </div>
  </article>
</template>

<script setup lang="ts">
import { useTexts } from "@/composables/useTexts";

interface Props {
  title: string;
  description: string;
  image: string;
  technologies?: string;
  liveUrl: string;
  buttonText: string;
  index: number;
  target?: string;
}

withDefaults(defineProps<Props>(), {
  technologies: '',
  target: '_blank',
})

const texts = useTexts()
</script>

<style scoped lang="scss">
.project-card {
  background: var(--card-color);
  border-radius: var(--border-radius);
  padding: 2.5rem; 
  display: flex;
  flex-direction: column;
  gap: 2rem;
  border: 2px solid var(--accent-color);
  box-shadow: 0 0 10px var(--accent-color);

  &__image {
    width: 100%;
    aspect-ratio: 16/9;
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    border-radius: 0.5rem;
  }

  &__content {
    flex: 1;
  }

  &__header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 1rem;
    margin-bottom: 1rem;
  }

  &__title {
    font-size: 1.75rem;
    font-weight: 700; 
    color: var(--text-color);
    margin: 0;
  }

  &__description {
    color: var(--muted-color);
    line-height: 1.6;
    margin: 0;
  }

  &__technologies {
    margin: 0.75rem 0 0;
    color: var(--accent-color);
    font-size: 0.9rem;
    line-height: 1.5;
  }

  &__technologies-label {
    color: var(--text-color);
    font-weight: 700;
  }

  &__actions {
    flex-shrink: 0;

    .btn {
      width: 10rem;
    }
  }
}

@media (min-width: 768px) {
  .project-card {
    flex-direction: row;
    align-items: center;

    &__image {
      width: 50%;
    }

    &__content {
      width: 50%;
    }
  }
}

@media (max-width: 480px) {
  .project-card {
    padding: 2rem;
    
    &__header {
      flex-direction: column;
      align-items: flex-start;
      gap: 1rem;
    }

    &__actions {
      width: 100%;
      
      .btn {
        width: 10rem;
      }
    }
  }
}
</style>
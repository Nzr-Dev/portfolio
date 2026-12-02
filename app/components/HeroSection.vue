<template>
  <section
    id="home"
    class="hero"
    role="banner"
    aria-labelledby="hero-heading"
  >
    <div class="hero__container">
      <div class="hero__content">
        <div class="hero__text">
          <h1 id="hero-heading" class="hero__name">{{ texts.hero.name }}</h1>
          <h2 class="hero__title">{{ texts.hero.title }}</h2>
          <p class="hero__description">{{ texts.hero.description }}</p>

          <div class="hero__buttons">
            <a
              href="https://www.linkedin.com/in/nazariy-voronchiy-71626139b"
              class="btn btn--primary"
              :aria-label="texts.common.hero.linkedinLabel"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/technologies/linkedin-icon.svg"
                class="hero__button-icon"
                alt=""
                aria-hidden="true"
              />
              <span>{{ texts.hero.ctaPrimary }}</span>
            </a>
            <a
              href="https://github.com/Nzr-Dev"
              class="btn btn--primary"
              :aria-label="texts.common.hero.githubLabel"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="/images/technologies/github-icon.svg"
                class="hero__button-icon"
                alt=""
                aria-hidden="true"
              />
              <span>{{ texts.hero.ctaSecondary }}</span>
            </a>
          </div>
        </div>

        <div class="hero__image">
          <div class="image__border">
            <img
              src="/images/profile.webp"
              :alt="texts.hero.imageAlt"
              loading="eager"
              class="hero__portrait"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useTexts } from "@/composables/useTexts";

const texts = useTexts();
</script>

<style scoped lang="scss">
.hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 6rem 1rem 2rem;

  &__container {
    max-width: var(--max-width);
    margin: 0 auto;
    width: 100%;
    padding: 0 1rem; /* Añadimos padding interno */
  }

  &__content {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    grid-template-areas:
      "image"
      "name"
      "title"
      "description"
      "buttons";
    align-items: stretch;
    row-gap: 0.75rem;
    text-align: center;
  }

  &__text {
    display: contents;

    .hero__name {
      grid-area: name;
      font-size: clamp(2.5rem, 8vw, 5rem);
      font-weight: 800;
      color: #fff;
      margin: 0 0 0.25rem;
      text-align: center;
      line-height: 1.1;
    }

    .hero__title {
      grid-area: title;
      font-size: clamp(1.5rem, 5vw, 2.25rem);
      color: var(--accent-color);
      margin: 0 0 0.5rem;
      text-align: center;
      font-weight: 600;
      line-height: 1.2;
    }

    .hero__description {
      grid-area: description;
      color: var(--muted-color);
      margin: 0 auto 1rem;
      line-height: 1.7;
      text-align: center;
      font-size: clamp(1rem, 3vw, 1.15rem);
      max-width: 600px;
    }
  }

  &__buttons {
    grid-area: buttons;
    display: flex;
    gap: 1rem;
    justify-content: center;
    flex-wrap: wrap;
    width: 100%;

    .btn {
      width: 15rem;
      height: 3.5rem;
      padding: 0 2.5rem;
      font-size: 1rem;
      font-weight: 700;
      gap: 0.5rem;
    }

    .hero__button-icon {
      width: 1.15rem;
      height: 1.15rem;
      flex: none;
      object-fit: contain;
    }

  }

  &__image {
    grid-area: image;
    display: flex;
    justify-content: center;
    margin: 0.5rem 0;

    .image__border {
      width: clamp(12rem, 40vw, 24rem);
      height: clamp(12rem, 40vw, 24rem);
      border-radius: 50%;
      overflow: hidden;
      background: var(--card-color);
      border: 2px solid var(--accent-color);
      box-shadow: var(--shadow-portrait);
      position: relative;
    }

    .hero__portrait {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }
}

/* Tablets */
@media (min-width: 640px) {
  .hero {
    padding: 6rem 1.5rem 2rem;

    &__container {
      padding: 0 1.5rem;
    }

    &__content {
      row-gap: 1rem;
    }

    &__buttons {
      gap: 1.25rem;

      .btn {
        padding: 0 2.5rem;
      }
    }

    &__image {
      .image__border {
        width: clamp(14rem, 35vw, 20rem);
        height: clamp(14rem, 35vw, 20rem);
      }
    }
  }
}

/* Desktop */
@media (min-width: 768px) {
  .hero {
    &__content {
      grid-template-columns: minmax(0, 1.15fr) minmax(16rem, 0.85fr);
      grid-template-areas:
        "name image"
        "title image"
        "description image"
        "buttons image";
      column-gap: 4rem;
      row-gap: 0.5rem;
      text-align: left;
    }

    &__text {
      .hero__name {
        text-align: left;
        font-size: clamp(3rem, 5vw, 5rem);
      }

      .hero__title {
        text-align: left;
        font-size: clamp(1.75rem, 3vw, 2.25rem);
      }

      .hero__description {
        text-align: left;
        margin-left: 0;
        margin-right: 0;
        font-size: clamp(1rem, 1.5vw, 1.15rem);
      }
    }

    &__buttons {
      justify-content: flex-start;
    }

    &__image {
      .image__border {
        width: clamp(16rem, 25vw, 24rem);
        height: clamp(16rem, 25vw, 24rem);
      }
    }
  }
}

/* Desktop grande */
@media (min-width: 1024px) {
  .hero {
    &__content {
      column-gap: 5rem;
    }
  }
}

/* Pantallas muy pequeñas */
@media (max-width: 480px) {
  .hero {
    padding: 5rem 0.5rem 2rem;

    &__container {
      padding: 0 0.5rem;
    }

    &__content {
      row-gap: 0.75rem;
    }

    &__buttons {
      flex-direction: column;
      align-items: center;
      gap: 0.75rem;
    }

    .btn {
      width: 100%;
      max-width: 300px;
      height: 3.25rem;
    }

    &__text {
      .hero__name {
        font-size: clamp(2.25rem, 9vw, 3rem);
      }

      .hero__title {
        font-size: clamp(1.25rem, 5.5vw, 1.75rem);
      }
    }

    &__image {
      .image__border {
        width: clamp(10rem, 50vw, 16rem);
        height: clamp(10rem, 50vw, 16rem);
      }
    }
  }
}

/* Pantallas extremadamente pequeñas */
@media (max-width: 360px) {
  .hero {
    padding: 4rem 0.5rem 2rem;

    &__content {
      row-gap: 0.5rem;
    }

    &__text {
      .hero__name {
        font-size: clamp(2rem, 10vw, 2.5rem);
      }

      .hero__title {
        font-size: clamp(1.1rem, 6vw, 1.5rem);
      }
    }

    &__image {
      .image__border {
        width: clamp(8rem, 45vw, 14rem);
        height: clamp(8rem, 45vw, 14rem);
      }
    }
  }
}
</style>

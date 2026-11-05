<template>
    <article class="component-card">
        <h2 class="component-card__title">{{ title }}</h2>

        <figure class="component-card__media">
            <img :src="image" :alt="imageAlt" loading="lazy" />
        </figure>

        <p class="component-card__description">{{ description }}</p>

        <a
            :href="href"
            class="btn btn--primary component-card__link"
            target="_blank"
            rel="noopener noreferrer"
        >
            {{ buttonText }}
        </a>
    </article>
</template>

<script setup lang="ts">
interface Props {
    title: string
    image: string
    imageAlt: string
    description: string
    href: string
    buttonText: string
}

defineProps<Props>()
</script>

<style scoped lang="scss">
@import "@/assets/scss/variables";

.component-card {
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 1.25rem;
    padding: 2rem;
    border: 2px solid var(--accent-color);
    border-radius: var(--border-radius);
    background: var(--card-color);
    box-shadow: 0 0 10px var(--accent-color);
}

.component-card__title {
    margin: 0;
    color: var(--text-color);
    font-size: 1.5rem;
    font-weight: 700;
    overflow-wrap: anywhere;
}

.component-card__media {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    margin: 0;
    overflow: hidden;
    border-radius: 0.5rem;
    background: var(--bg-color);
}

.component-card__media img {
    display: block;
    width: 100%;
    height: auto;
    max-height: 28rem;
    object-fit: contain;
}

.component-card__description {
    margin: 0;
    color: var(--muted-color);
    line-height: 1.6;
}

.component-card__link {
    align-self: flex-start;
    margin-top: auto;
}

@media (max-width: 480px) {
    .component-card {
        padding: 1.25rem;
    }
}

</style>
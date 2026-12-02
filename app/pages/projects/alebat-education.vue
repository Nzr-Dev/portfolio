<template>
    <div class="alebat-page">
        <SiteNavbar />
        <main class="alebat-page__main">
            <a class="alebat-page__back" href="/#projects">{{ texts.backToProjects }}</a>

            <header class="alebat-page__header">
                <p class="alebat-page__eyebrow">{{ texts.eyebrow }}</p>
                <h1>{{ texts.title }}</h1>
                <p class="alebat-page__intro">{{ texts.intro }}</p>
            </header>

            <section class="alebat-page__references" aria-labelledby="inspiria-links-heading">
                <h2 id="inspiria-links-heading">{{ texts.inspiriaSectionTitle }}</h2>
                <ul>
                    <li v-for="site in texts.inspiriaPages" :key="site.url">
                        <a :href="site.url" target="_blank" rel="noopener noreferrer">{{ site.name }}</a>
                    </li>
                </ul>
            </section>

            <section class="alebat-page__components" aria-labelledby="components-heading">
                <h2 id="components-heading">{{ texts.componentsSectionTitle }}</h2>
                <div class="alebat-page__grid">
                    <ComponentCard
                        v-for="component in texts.components"
                        :key="component.title"
                        v-bind="component"
                    />
                </div>
            </section>

            <section class="alebat-page__references alebat-page__references--alebat" aria-labelledby="alebat-sites-heading">
                <h2 id="alebat-sites-heading">{{ texts.alebatSectionTitle }}</h2>
                <p>{{ texts.alebatSectionIntro }}</p>
                <ul>
                    <li v-for="site in texts.alebatSites" :key="site.url">
                        <a :href="site.url" target="_blank" rel="noopener noreferrer">{{ site.name }}</a>
                    </li>
                </ul>
            </section>
        </main>
        <SiteFooter />
    </div>
</template>

<script setup lang="ts">
import ComponentCard from "@/components/ComponentCard.vue"
import SiteFooter from "@/components/SiteFooter.vue"
import SiteNavbar from "@/components/SiteNavbar.vue"
import texts from "@/content/alebat-education.json"

useHead({
    title: texts.seoTitle,
})
</script>

<style scoped lang="scss">
.alebat-page {
    padding-top: 6rem;
}

.alebat-page__main {
    width: min(100% - 3rem, var(--max-width));
    margin: 0 auto;
    padding: 2rem 0 5rem;
}

.alebat-page__back,
.alebat-page__references a {
    color: var(--accent-color);
    text-decoration: underline;
    text-underline-offset: 0.2em;
}

.alebat-page__header {
    max-width: 52rem;
    margin: 2rem 0 3rem;
}

.alebat-page__eyebrow {
    margin: 0 0 0.75rem;
    color: var(--accent-color);
    font-weight: 700;
}

.alebat-page__header h1 {
    margin: 0 0 1rem;
    color: #fff;
    font-size: 2.5rem;
}

.alebat-page__intro,
.alebat-page__references p {
    max-width: 48rem;
    margin: 0;
    color: var(--muted-color);
    line-height: 1.7;
}

.alebat-page__references {
    margin: 0 0 3rem;
    padding: 1.5rem 0;
    border-top: 1px solid rgba(100, 255, 218, 0.25);
    border-bottom: 1px solid rgba(100, 255, 218, 0.25);
}

.alebat-page__references h2,
.alebat-page__components > h2 {
    margin: 0 0 1rem;
    color: var(--text-color);
    font-size: 1.5rem;
}

.alebat-page__references ul {
    display: flex;
    flex-wrap: wrap;
    gap: 0.75rem 1.5rem;
    margin: 1rem 0 0;
    padding: 0;
    list-style: none;
}

.alebat-page__components {
    margin-bottom: 4rem;
}

.alebat-page__grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 28rem), 1fr));
    align-items: stretch;
    gap: 2rem;
}

.alebat-page__references--alebat {
    margin-bottom: 0;
}

@media (max-width: 600px) {
    .alebat-page__main {
        width: calc(100% - 2rem);
    }

    .alebat-page__header h1 {
        font-size: 2rem;
    }
}
</style>

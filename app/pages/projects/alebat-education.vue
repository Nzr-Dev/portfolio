<template>
    <div class="alebat-page">
        <Navbar />
        <main class="alebat-page__main">
            <a class="alebat-page__back" href="/#projects">Volver a proyectos</a>

            <header class="alebat-page__header">
                <p class="alebat-page__eyebrow">Alebat Education · Cliente: Inspiria Dental</p>
                <h1>Componentes desarrollados para Inspiria Dental</h1>
                <p class="alebat-page__intro">
                    Durante mi etapa en Alebat Education desarrollé estos componentes para Inspiria Dental.
                    Aquí muestro las piezas en las que trabajé; el resto de cada web fue desarrollado por el equipo.
                </p>
            </header>

            <section class="alebat-page__references" aria-labelledby="inspiria-links-heading">
                <h2 id="inspiria-links-heading">Páginas de Inspiria Dental</h2>
                <ul>
                    <li v-for="site in inspiriaPages" :key="site.url">
                        <a :href="site.url" target="_blank" rel="noopener noreferrer">{{ site.name }}</a>
                    </li>
                </ul>
            </section>

            <section class="alebat-page__components" aria-labelledby="components-heading">
                <h2 id="components-heading">Componentes</h2>
                <div class="alebat-page__grid">
                    <ComponentCard
                        v-for="component in components"
                        :key="component.title"
                        v-bind="component"
                    />
                </div>
            </section>

            <section class="alebat-page__references alebat-page__references--alebat" aria-labelledby="alebat-sites-heading">
                <h2 id="alebat-sites-heading">Otras webs de Alebat Education</h2>
                <p>Los componentes también se utilizaron en plataformas de otros ámbitos:</p>
                <ul>
                    <li v-for="site in alebatSites" :key="site.url">
                        <a :href="site.url" target="_blank" rel="noopener noreferrer">{{ site.name }}</a>
                    </li>
                </ul>
            </section>
        </main>
        <Footer />
    </div>
</template>

<script setup lang="ts">
import ComponentCard from "@/components/ComponentCard.vue"
import Footer from "@/components/Footer.vue"
import Navbar from "@/components/Navbar.vue"

useHead({
    title: "Componentes para Inspiria Dental | Alebat Education",
})

const inspiriaPages = [
    { name: "Inicio", url: "https://inspiriadental.com/" },
    { name: "Channels", url: "https://inspiriadental.com/channels" },
    { name: "Contenidos", url: "https://inspiriadental.com/contenidos" },
    { name: "Protagonistas", url: "https://inspiriadental.com/protagonistas" },
]

const alebatSites = [
    { name: "Traumatología", url: "https://traumatologia.alebateducation.com/" },
    { name: "Oncología", url: "https://oncologia.alebateducation.com/" },
    { name: "Cirugía", url: "https://cirugia.alebateducation.com/" },
    { name: "Edificio Hospital", url: "https://edificiohospital.alebateducation.com/" },
    { name: "Emergencias", url: "https://emergencias.alebateducation.com/" },
    { name: "Salud mental", url: "https://salud-mental.alebateducation.com/" },
]

const components = [
    {
        title: "MainCard",
        image: "/images/projects/alebat-education/main-card.png",
        imageAlt: "Captura de la tarjeta principal de contenidos de Inspiria Dental",
        description:
            "Tarjeta de contenido con imagen de fondo, título, numeración y botón de información. Puede desplegar una ficha lateral con categorías, metadatos y logotipo.",
        href: "https://inspiriadental.com/contenidos",
        buttonText: "Ver en Contenidos",
    },
    {
        title: "ProtagonistCard",
        image: "/images/projects/alebat-education/protagonist-card.png",
        imageAlt: "Captura de una tarjeta individual de protagonista",
        description:
            "Tarjeta individual de perfil con imagen, nombre superpuesto y una etiqueta opcional para destacar novedades.",
        href: "https://inspiriadental.com/protagonistas",
        buttonText: "Ver Protagonistas",
    },
    {
        title: "ProtagonistGrid",
        image: "/images/projects/alebat-education/protagonist-grid.png",
        imageAlt: "Captura de la cuadrícula de protagonistas",
        description:
            "Cuadrícula responsive que organiza las tarjetas de protagonistas y ajusta el número de columnas al tamaño de pantalla.",
        href: "https://inspiriadental.com/protagonistas",
        buttonText: "Ver Protagonistas",
    },
    {
        title: "ProtagonistSlider",
        image: "/images/projects/alebat-education/protagonist-slider.png",
        imageAlt: "Captura del carrusel de protagonistas",
        description:
            "Carrusel de gran formato con imagen, etiqueta, título, descripción, indicadores de navegación y enlace para cada elemento.",
        href: "https://inspiriadental.com/protagonistas",
        buttonText: "Ver Protagonistas",
    },
    {
        title: "ProtagonistInfo",
        image: "/images/projects/alebat-education/protagonist-info.png",
        imageAlt: "Captura de la ficha informativa de un protagonista",
        description:
            "Ficha de perfil con biografía e imagen, además de un control para desplegar información ampliada. Este componente ya no aparece en la versión pública actual; el enlace lleva a la sección relacionada.",
        href: "https://inspiriadental.com/protagonistas",
        buttonText: "Ver sección relacionada",
    },
    {
        title: "Separator",
        image: "/images/projects/alebat-education/separator.png",
        imageAlt: "Captura del separador horizontal reutilizable",
        description:
            "Separador horizontal con degradado de color, reutilizado para dividir secciones en distintas páginas de Inspiria Dental.",
        href: "https://inspiriadental.com/",
        buttonText: "Ver Inspiria Dental",
    },
]
</script>

<style scoped lang="scss">
@import "@/assets/scss/variables";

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

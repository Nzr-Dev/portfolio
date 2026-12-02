<template>
  <div class="main-container">
    <SiteNavbar />
    <HeroSection />
    <ProjectsSection />
    <TechnologiesSection />
    <ExperienceSection />
    <ContactForm />
    <SiteFooter />
  </div>
</template>

<script setup lang="ts">
import { useTexts } from "@/composables/useTexts";

const texts = useTexts();

useHead({
  title: texts.seoTitle,
});
</script>
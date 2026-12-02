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

useSeoMeta({
  title: texts.seoTitle,
  description: texts.seoDescription,
  ogTitle: texts.seoTitle,
  ogDescription: texts.seoDescription,
  ogType: "website",
  ogSiteName: "Nazariy Voronchiy",
  ogLocale: "es_ES",
  twitterCard: "summary",
  twitterTitle: texts.seoTitle,
  twitterDescription: texts.seoDescription,
});
</script>

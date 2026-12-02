<template>
  <nav class="navbar" role="navigation" :aria-label="texts.common.navigation.ariaLabel">
    <div class="nav-links">
      <a
        v-for="link in navigationLinks"
        :key="link.id"
        :href="getLinkHref(link.href)"
        class="nav-link"
        :class="{ 'nav-link--active': route.path === '/' && activeSection === link.id }"
        :aria-current="route.path === '/' && activeSection === link.id ? 'location' : undefined"
        @click="route.path === '/' && setActiveSection(link.id)"
      >
        {{ link.text }}
      </a>
    </div>
  </nav>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import { useRoute } from "vue-router";
import { useTexts } from "@/composables/useTexts";

const route = useRoute();
const texts = useTexts()

const navigationLinks = [
  { id: "home", href: "#home", text: texts.common.navigation.home },
  { id: "projects", href: "#projects", text: texts.common.navigation.projects },
  { id: "technologies", href: "#technologies", text: texts.common.navigation.technologies },
  { id: "experience", href: "#experience", text: texts.common.navigation.experience },
  { id: "contact", href: "#contact", text: texts.common.navigation.contact },
];

const activeSection = ref("home");
let sections: HTMLElement[] = [];
let pendingSectionId: string | null = null;

const getLinkHref = (href: string) => route.path === "/" ? href : `/${href}`;

const setActiveSection = (sectionId: string) => {
  activeSection.value = sectionId;
  pendingSectionId = sectionId;
};

const updateActiveSection = () => {
  const activationPoint = window.innerHeight * 0.35;
  const reachedPageEnd =
    window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;

  if (pendingSectionId) {
    const pendingSection = sections.find((section) => section.id === pendingSectionId);
    const pendingBounds = pendingSection?.getBoundingClientRect();
    const targetReached =
      pendingBounds && pendingBounds.top <= activationPoint && pendingBounds.bottom > activationPoint;

    if (!targetReached && !reachedPageEnd) return;
    pendingSectionId = null;
  }

  let currentSection = sections[0];

  for (const section of sections) {
    if (section.getBoundingClientRect().top <= activationPoint) {
      currentSection = section;
    } else {
      break;
    }
  }

  if (reachedPageEnd) {
    currentSection = sections[sections.length - 1];
  }

  if (currentSection) activeSection.value = currentSection.id;
};

onMounted(() => {
  sections = navigationLinks
    .map((link) => document.getElementById(link.id))
    .filter((section): section is HTMLElement => section !== null);
  updateActiveSection();
  window.addEventListener("scroll", updateActiveSection, { passive: true });
  window.addEventListener("resize", updateActiveSection);
});

onUnmounted(() => {
  window.removeEventListener("scroll", updateActiveSection);
  window.removeEventListener("resize", updateActiveSection);
});
</script>

<style scoped lang="scss">
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: rgba(10, 25, 47, 0.8);
  backdrop-filter: blur(6px);
  box-shadow: var(--shadow-navbar);
  z-index: 1000;
  padding: 0.75rem 0;
}

@keyframes navbar-underline-flicker {
  0%, 2.2%, 13.2%, 46%, 77.3%, 100% {
    box-shadow: var(--glow-navbar-active);
  }

  0.3%, 11.4%, 44.5%, 76.1% {
    box-shadow: 0 -1px 5px var(--accent-color),
      0 -4px 11px var(--accent-color), 0 -9px 20px var(--accent-color);
  }

  0.7%, 12%, 74.5% {
    box-shadow: 0 -1px 3px var(--accent-color);
  }

  1.1%, 12.7%, 45.2%, 75%, 76.6% {
    box-shadow: 0 -4px 16px var(--accent-color),
      0 -12px 32px var(--accent-color), 0 -24px 52px var(--accent-color);
  }

  76% {
    box-shadow: 0 -2px 6px var(--accent-color),
      0 -7px 17px var(--accent-color);
  }
}


.nav-links {
  max-width: var(--navbar-content-max);
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0 1rem;
  width: 100%;
  overflow: hidden;
}

.nav-link {
  color: var(--text-color);
  font-weight: 500;
  transition: all 0.3s ease;
  text-decoration: none;
  padding: 0.4rem 0.1rem;
  /* Tamaño de letra máximo posible con responsividad garantizada */
  font-size: clamp(0.75rem, 3.5vw, 1.1rem);
  position: relative;
  -webkit-tap-highlight-color: transparent;
  white-space: nowrap;
  text-align: center;
  flex: 1 1 auto;
  min-width: 0;

  &::after {
    content: "";
    position: absolute;
    width: 0;
    height: 2px;
    bottom: 0;
    left: 50%;
    background-color: var(--accent-color);
    transition: all 0.3s ease;
    transform: translateX(-50%);
  }

  &:hover,
  &:focus,
  &--active {
    color: var(--accent-color);
    outline: none;

    &::after {
      width: 100%;
      box-shadow: var(--glow-navbar-active);
      animation: navbar-underline-flicker 6.4s steps(1, end) infinite;
    }
  }
}

/* Ajustes progresivos que maximizan el tamaño de letra */
@media (max-width: 1024px) {
  .nav-links {
    gap: 0.4rem;
    padding: 0 0.8rem;
  }

  .nav-link {
    font-size: clamp(0.7rem, 3.2vw, 1rem);
  }
}

@media (max-width: 768px) {
  .nav-links {
    gap: 0.3rem;
    padding: 0 0.6rem;
  }

  .nav-link {
    font-size: clamp(0.65rem, 3vw, 0.95rem);
  }
}

@media (max-width: 640px) {
  .nav-links {
    gap: 0.2rem;
    padding: 0 0.5rem;
  }

  .nav-link {
    font-size: clamp(0.6rem, 2.8vw, 0.9rem);
  }
}

@media (max-width: 480px) {
  .nav-links {
    gap: 0.15rem;
    padding: 0 0.4rem;
  }

  .nav-link {
    font-size: clamp(0.55rem, 2.6vw, 0.85rem);
  }
}

@media (max-width: 360px) {
  .nav-links {
    gap: 0.1rem;
    padding: 0 0.3rem;
  }

  .nav-link {
    font-size: clamp(0.5rem, 2.4vw, 0.8rem);
  }
}

@media (max-width: 320px) {
  .nav-links {
    gap: 0.05rem;
    padding: 0 0.25rem;
  }

  .nav-link {
    font-size: clamp(0.45rem, 2.2vw, 0.75rem);
  }
}

/* Para pantallas muy grandes, tamaño máximo fijo */
@media (min-width: 1400px) {
  .nav-link {
    font-size: 1.1rem;
  }
}
</style>

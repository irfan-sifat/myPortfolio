<script setup>
import NavBar from '@/components/NavBar.vue'
import HeroSection from '@/components/HeroSection.vue'
import ServiceSection from '@/components/ServiceSection.vue'
import ExperienceSection from '@/components/ExperienceSection.vue'
import SkillSection from '@/components/SkillSection.vue'
import PortfolioSection from '@/components/portfolioSection.vue'
import ContactSection from '@/components/ContactSection.vue'
import SiteFooter from '@/components/footer.vue'
import DotGrid from '@/components/DotGrid.vue'
</script>

<template>
  <DotGrid />
  <NavBar />
  <main>
    <HeroSection />
    <ExperienceSection />
    <ServiceSection />
    <SkillSection />
    <PortfolioSection />
    <ContactSection />
  </main>
  <SiteFooter />
</template>

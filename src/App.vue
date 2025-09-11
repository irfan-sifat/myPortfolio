<script setup>
import heroSection from '@/components/HeroSection.vue'
import serviceSection from '@/components/ServiceSection.vue'
import skillSection from '@/components/SkillSection.vue'
import portfolioSection from '@/components/portfolioSection.vue';
import Footer from '@/components/footer.vue';
</script>

<style>
body {
  overflow-x: hidden;
}
</style>

<template>
  <heroSection />
  <serviceSection />
  <skillSection />
  <portfolioSection />
  <Footer />
</template>
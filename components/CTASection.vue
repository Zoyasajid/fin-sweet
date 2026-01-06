<template>
  <section class="section-padding bg-gradient-to-br from-primary-600 to-primary-800 animate-fade-in-up">
    <div class="container-custom">
      <div class="max-w-4xl mx-auto text-center">
        <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
          Ready to Get Started?
        </h2>
        <p class="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
          Join thousands of teams already using FinSweet to build amazing SaaS products and communities.
        </p>
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
          <UButton 
            size="xl"
            color="white"
            variant="solid"
            class="w-full sm:w-auto px-8 py-6 text-lg font-semibold text-primary-600"
            to="/signup"
          >
            Start Free Trial
            <template #trailing>
              <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </template>
          </UButton>
          
          <UButton 
            size="xl"
            variant="outline"
            color="white"
            class="w-full sm:w-auto px-8 py-6 text-lg font-semibold border-2"
            to="/contact"
          >
            Contact Sales
          </UButton>
        </div>
        <p class="text-primary-200 text-sm mt-6">
          No credit card required • 14-day free trial • Cancel anytime
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
</script>



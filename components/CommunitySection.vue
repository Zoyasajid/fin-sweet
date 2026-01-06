<template>
  <section
    id="community"
    class="section-padding bg-white"
    data-animate-on-scroll
  >
    <div class="container-custom">
      <div class="text-center max-w-3xl mx-auto mb-16">
        <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
          Join Our Growing Community
        </h2>
        <p class="text-xl text-gray-600">
          Connect with thousands of developers, entrepreneurs, and creators building the future
        </p>
      </div>
      
      <!-- Stats -->
      <div class="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
        <div class="text-center">
          <div class="text-4xl md:text-5xl font-bold text-primary-600 mb-2">10K+</div>
          <div class="text-gray-600">Active Members</div>
        </div>
        <div class="text-center">
          <div class="text-4xl md:text-5xl font-bold text-primary-600 mb-2">50K+</div>
          <div class="text-gray-600">Monthly Posts</div>
        </div>
        <div class="text-center">
          <div class="text-4xl md:text-5xl font-bold text-primary-600 mb-2">99%</div>
          <div class="text-gray-600">Satisfaction Rate</div>
        </div>
        <div class="text-center">
          <div class="text-4xl md:text-5xl font-bold text-primary-600 mb-2">24/7</div>
          <div class="text-gray-600">Community Support</div>
        </div>
      </div>
      
      <!-- Testimonials -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        <div 
          v-for="testimonial in testimonials" 
          :key="testimonial.name"
          class="p-6 rounded-xl border border-gray-200 bg-gray-50 hover:shadow-lg transition-shadow"
          data-animate-on-scroll
        >
          <div class="flex items-center mb-4">
            <div class="w-12 h-12 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold text-lg">
              {{ testimonial.name.charAt(0) }}
            </div>
            <div class="ml-4">
              <div class="font-semibold text-gray-900">{{ testimonial.name }}</div>
              <div class="text-sm text-gray-600">{{ testimonial.role }}</div>
            </div>
          </div>
          <p class="text-gray-700 italic">"{{ testimonial.quote }}"</p>
          <div class="flex mt-4">
            <svg 
              v-for="i in 5" 
              :key="i"
              class="w-5 h-5 text-yellow-400" 
              fill="currentColor" 
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          </div>
        </div>
      </div>
      
      <!-- CTA -->
      <div class="text-center">
        <UButton 
          size="xl"
          color="primary"
          class="px-8 py-6 text-lg font-semibold"
          to="/signup"
        >
          Join Community
          <template #trailing>
            <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </template>
        </UButton>
      </div>
    </div>
  </section>
</template>

<script setup>
const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'CEO, TechStart',
    quote: 'FinSweet has transformed how we build and scale our SaaS. The community support is incredible!',
  },
  {
    name: 'Michael Chen',
    role: 'Founder, CloudApp',
    quote: 'Best platform we\'ve used. Fast, reliable, and the team behind it is amazing.',
  },
  {
    name: 'Emily Rodriguez',
    role: 'CTO, DataFlow',
    quote: 'The features are exactly what we needed. Our productivity has increased by 300%.',
  },
]
</script>



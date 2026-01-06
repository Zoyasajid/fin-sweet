<template>
  <section
    class="pt-32 pb-16 md:pt-40 md:pb-24 bg-gradient-to-b from-white to-gray-50"
    data-animate-on-scroll
  >
    <div class="container-custom">
      <div class="max-w-4xl mx-auto text-center">
        <div class="inline-flex items-center px-4 py-2 rounded-full bg-primary-50 text-primary-700 text-sm font-medium mb-6">
          <span class="mr-2">✨</span>
          New: AI-Powered Features Now Available
        </div>
        
        <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
          Build Your
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-800">
            SaaS Community
          </span>
          <br />
          Faster Than Ever
        </h1>
        
        <p class="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Everything you need to launch, grow, and scale your SaaS platform with an engaged community. 
          Built for modern teams who move fast.
        </p>
        
        <div class="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <UButton 
            size="xl"
            color="primary"
            class="w-full sm:w-auto px-8 py-6 text-lg font-semibold"
            to="/signup"
          >
            Get Started Free
            <template #trailing>
              <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </template>
          </UButton>
          
          <UButton 
            size="xl"
            variant="outline"
            color="gray"
            class="w-full sm:w-auto px-8 py-6 text-lg font-semibold"
            to="#features"
          >
            Watch Demo
            <template #trailing>
              <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </template>
          </UButton>
        </div>
        
        <!-- Stats -->
        <div class="grid grid-cols-3 gap-8 max-w-2xl mx-auto pt-8 border-t border-gray-200">
          <div>
            <div class="text-3xl md:text-4xl font-bold text-gray-900 mb-1">10K+</div>
            <div class="text-sm text-gray-600">Active Users</div>
          </div>
          <div>
            <div class="text-3xl md:text-4xl font-bold text-gray-900 mb-1">99.9%</div>
            <div class="text-sm text-gray-600">Uptime</div>
          </div>
          <div>
            <div class="text-3xl md:text-4xl font-bold text-gray-900 mb-1">24/7</div>
            <div class="text-sm text-gray-600">Support</div>
          </div>
        </div>
      </div>
      
      <!-- Hero Image/Dashboard Preview -->
      <div class="mt-16 max-w-6xl mx-auto">
        <div class="relative rounded-2xl shadow-2xl overflow-hidden border border-gray-200">
          <div class="bg-gradient-to-br from-gray-50 to-gray-100 p-8 md:p-12">
            <div class="bg-white rounded-lg shadow-lg p-6">
              <div class="flex items-center space-x-2 mb-4">
                <div class="w-3 h-3 rounded-full bg-red-500"></div>
                <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div class="w-3 h-3 rounded-full bg-green-500"></div>
              </div>
              <div class="space-y-4">
                <div class="h-4 bg-gray-200 rounded w-3/4"></div>
                <div class="h-4 bg-gray-200 rounded w-1/2"></div>
                <div class="grid grid-cols-3 gap-4 mt-6">
                  <div class="h-24 bg-gradient-to-br from-primary-100 to-primary-200 rounded-lg"></div>
                  <div class="h-24 bg-gradient-to-br from-primary-100 to-primary-200 rounded-lg"></div>
                  <div class="h-24 bg-gradient-to-br from-primary-100 to-primary-200 rounded-lg"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
</script>



<template>
  <nav class="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
    <div class="container-custom">
      <div class="flex items-center justify-between h-16 md:h-20">
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center space-x-2">
          <div class="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
            <span class="text-white font-bold text-xl">F</span>
          </div>
          <span class="text-xl md:text-2xl font-bold text-gray-900">FinSweet</span>
        </NuxtLink>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center space-x-8">
          <NuxtLink 
            v-for="item in navItems" 
            :key="item.name"
            :to="item.href"
            class="text-gray-700 hover:text-primary-600 transition-colors font-medium"
          >
            {{ item.name }}
          </NuxtLink>
        </div>

        <!-- CTA Buttons -->
        <div class="hidden md:flex items-center space-x-4">
          <UButton 
            to="/login" 
            variant="ghost" 
            color="gray"
            class="font-medium"
          >
            Sign In
          </UButton>
          <UButton 
            to="/signup" 
            color="primary"
            class="font-medium"
          >
            Get Started
          </UButton>
        </div>

        <!-- Mobile Menu Button -->
        <UButton
          @click="mobileMenuOpen = !mobileMenuOpen"
          variant="ghost"
          color="gray"
          class="md:hidden"
          icon="i-heroicons-bars-3"
        />
      </div>

      <!-- Mobile Menu -->
      <div 
        v-if="mobileMenuOpen"
        class="md:hidden py-4 border-t border-gray-200"
      >
        <div class="flex flex-col space-y-4">
          <NuxtLink 
            v-for="item in navItems" 
            :key="item.name"
            :to="item.href"
            @click="mobileMenuOpen = false"
            class="text-gray-700 hover:text-primary-600 transition-colors font-medium py-2"
          >
            {{ item.name }}
          </NuxtLink>
          <div class="flex flex-col space-y-2 pt-4 border-t border-gray-200">
            <UButton 
              to="/login" 
              variant="ghost" 
              color="gray"
              block
              class="font-medium"
            >
              Sign In
            </UButton>
            <UButton 
              to="/signup" 
              color="primary"
              block
              class="font-medium"
            >
              Get Started
            </UButton>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
const mobileMenuOpen = ref(false)

const navItems = [
  { name: 'Home', href: '/' },
  { name: 'Features', href: '#features' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'Community', href: '#community' },
  { name: 'About', href: '#about' },
]
</script>



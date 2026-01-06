<template>
  <section
    id="pricing"
    class="section-padding bg-gray-50"
    data-animate-on-scroll
  >
    <div class="container-custom">
      <div class="text-center max-w-3xl mx-auto mb-16">
        <h2 class="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
          Simple, Transparent Pricing
        </h2>
        <p class="text-xl text-gray-600 mb-8">
          Choose the plan that's right for you. All plans include a 14-day free trial.
        </p>
        <div class="flex items-center justify-center gap-4">
          <span :class="['text-sm font-medium transition-colors', !annualBilling ? 'text-gray-900' : 'text-gray-500']">
            Monthly
          </span>
          <button
            @click="annualBilling = !annualBilling"
            :class="[
              'relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
              annualBilling ? 'bg-primary-600' : 'bg-gray-200'
            ]"
          >
            <span
              :class="[
                'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
                annualBilling ? 'translate-x-6' : 'translate-x-1'
              ]"
            />
          </button>
          <div class="flex items-center gap-2">
            <span :class="['text-sm font-medium transition-colors', annualBilling ? 'text-gray-900' : 'text-gray-500']">
              Annual
            </span>
            <span v-if="annualBilling" class="text-xs bg-primary-100 text-primary-700 px-2 py-0.5 rounded font-medium">
              Save 20%
            </span>
          </div>
        </div>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <div 
          v-for="plan in pricingPlans" 
          :key="plan.name"
          :class="[
            'relative p-8 rounded-2xl border-2 transition-all duration-300',
            plan.popular 
              ? 'border-primary-500 bg-white shadow-xl scale-105' 
              : 'border-gray-200 bg-white hover:border-primary-300 hover:shadow-lg'
          ]"
          data-animate-on-scroll
        >
          <div v-if="plan.popular" class="absolute -top-4 left-1/2 transform -translate-x-1/2">
            <span class="bg-primary-500 text-white px-4 py-1 rounded-full text-sm font-semibold">
              Most Popular
            </span>
          </div>
          
          <div class="text-center mb-8">
            <h3 class="text-2xl font-bold text-gray-900 mb-2">{{ plan.name }}</h3>
            <p class="text-gray-600 mb-6">{{ plan.description }}</p>
            <div class="flex items-baseline justify-center">
              <span class="text-5xl font-bold text-gray-900">
                ${{ annualBilling ? Math.round(plan.price * 0.8) : plan.price }}
              </span>
              <span class="text-gray-600 ml-2">/month</span>
            </div>
            <p v-if="annualBilling" class="text-sm text-gray-500 mt-2">
              Billed annually (${{ Math.round(plan.price * 0.8 * 12) }}/year)
            </p>
            <p v-else class="text-sm text-gray-500 mt-2">
              Billed monthly
            </p>
          </div>
          
          <UButton 
            :color="plan.popular ? 'primary' : 'gray'"
            :variant="plan.popular ? 'solid' : 'outline'"
            block
            size="lg"
            class="mb-8 font-semibold"
            to="/signup"
          >
            Get Started
          </UButton>
          
          <ul class="space-y-4">
            <li 
              v-for="feature in plan.features" 
              :key="feature"
              class="flex items-start"
            >
              <svg class="w-5 h-5 text-primary-500 mr-3 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
              </svg>
              <span class="text-gray-700">{{ feature }}</span>
            </li>
          </ul>
        </div>
      </div>
      
      <div class="text-center mt-12">
        <p class="text-gray-600 mb-4">
          Need a custom solution? 
          <NuxtLink to="/contact" class="text-primary-600 hover:text-primary-700 font-semibold">
            Contact our sales team
          </NuxtLink>
        </p>
      </div>
    </div>
  </section>
</template>

<script setup>
const annualBilling = ref(false)

const pricingPlans = [
  {
    name: 'Starter',
    description: 'Perfect for individuals and small teams',
    price: 29,
    popular: false,
    features: [
      'Up to 5 team members',
      '10GB storage',
      'Basic analytics',
      'Email support',
      'Community access',
      'API access',
    ],
  },
  {
    name: 'Professional',
    description: 'Best for growing businesses',
    price: 79,
    popular: true,
    features: [
      'Up to 25 team members',
      '100GB storage',
      'Advanced analytics',
      'Priority support',
      'Community access',
      'Full API access',
      'Custom integrations',
      'Advanced security',
    ],
  },
  {
    name: 'Enterprise',
    description: 'For large organizations',
    price: 199,
    popular: false,
    features: [
      'Unlimited team members',
      'Unlimited storage',
      'Custom analytics',
      '24/7 dedicated support',
      'Community access',
      'Full API access',
      'Custom integrations',
      'Advanced security',
      'SLA guarantee',
      'Custom onboarding',
    ],
  },
]
</script>


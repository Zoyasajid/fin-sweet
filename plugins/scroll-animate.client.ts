export default defineNuxtPlugin(() => {
  if (process.server) return

  const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-animate-on-scroll]'))
  if (!elements.length) return

  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement
          const delay = el.dataset.animateDelay
          if (delay) {
            el.style.transitionDelay = delay
          }
          el.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    },
    {
      threshold: 0.15,
    }
  )

  elements.forEach(el => observer.observe(el))
})


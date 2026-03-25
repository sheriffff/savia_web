export const vAnimate = {
  mounted(el, binding) {
    const delay = binding.value?.delay || '0s'
    el.classList.add('scroll-hidden')
    el.style.transitionDelay = delay

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.remove('scroll-hidden')
          el.classList.add('scroll-visible')
          observer.unobserve(el)
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(el)
  }
}

/**
* Template Name: MyResume - v4.9.2
* Template URL: https://bootstrapmade.com/free-html-bootstrap-template-my-resume/
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/
(function() {
  "use strict";

  /**
   * Easy selector helper function
   */
  const select = (el, all = false) => {
    el = el.trim()
    if (all) {
      return [...document.querySelectorAll(el)]
    } else {
      return document.querySelector(el)
    }
  }

  /**
   * Easy event listener function
   */
  const on = (type, el, listener, all = false) => {
    let selectEl = select(el, all)
    if (selectEl) {
      if (all) {
        selectEl.forEach(e => e.addEventListener(type, listener))
      } else {
        selectEl.addEventListener(type, listener)
      }
    }
  }

  /**
   * Easy on scroll event listener 
   */
  const onscroll = (el, listener) => {
    el.addEventListener('scroll', listener)
  }

  const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const translate = (key, fallback) => {
    if (window.SiteI18n && typeof window.SiteI18n.t === 'function') {
      return window.SiteI18n.t(key) || fallback
    }
    return fallback
  }

  /**
   * Navbar links active state on scroll
   */
  let navbarlinks = select('#navbar .scrollto', true)
  const navbarlinksActive = () => {
    let position = window.scrollY + 500
    navbarlinks.forEach(navbarlink => {
      if (!navbarlink.hash) return
      let section = select(navbarlink.hash)
      if (!section) return
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        navbarlink.classList.add('active')
      } else {
        navbarlink.classList.remove('active')
      }
    })
  }
  window.addEventListener('load', navbarlinksActive)
  onscroll(document, navbarlinksActive)

  /**
   * Scrolls to an element with header offset
   */
  const scrollto = (el) => {
    let elementPos = select(el).offsetTop
    window.scrollTo({
      top: elementPos,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth'
    })
  }

  /**
   * Back to top button
   */
  let backtotop = select('.back-to-top')
  if (backtotop) {
    const toggleBacktotop = () => {
      if (window.scrollY > 100) {
        backtotop.classList.add('active')
      } else {
        backtotop.classList.remove('active')
      }
    }
    window.addEventListener('load', toggleBacktotop)
    onscroll(document, toggleBacktotop)
  }

  /**
   * Mobile nav toggle
   */
  const mobileToggle = select('.mobile-nav-toggle')
  const closeMobileNav = () => {
    const body = select('body')
    if (!body.classList.contains('mobile-nav-active')) return
    body.classList.remove('mobile-nav-active')
    if (mobileToggle) {
      mobileToggle.setAttribute('aria-expanded', 'false')
      mobileToggle.setAttribute('aria-label', translate('a11y.openMenu', 'Open navigation menu'))
      const icon = mobileToggle.querySelector('i')
      if (icon) {
        icon.classList.add('bi-list')
        icon.classList.remove('bi-x')
      }
    }
  }

  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      const body = select('body')
      const isOpen = body.classList.toggle('mobile-nav-active')
      mobileToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false')
      mobileToggle.setAttribute('aria-label', isOpen ? translate('a11y.closeMenu', 'Close navigation menu') : translate('a11y.openMenu', 'Open navigation menu'))
      const icon = mobileToggle.querySelector('i')
      if (icon) {
        icon.classList.toggle('bi-list', !isOpen)
        icon.classList.toggle('bi-x', isOpen)
      }
    })

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeMobileNav()
      }
    })
  }

  /**
   * Scrool with ofset on links with a class name .scrollto
   */
  on('click', '.scrollto', function(e) {
    if (select(this.hash)) {
      e.preventDefault()
      closeMobileNav()
      scrollto(this.hash)
    }
  }, true)

  /**
   * Scroll with ofset on page load with hash links in the url
   */
  window.addEventListener('load', () => {
    if (window.location.hash) {
      if (select(window.location.hash)) {
        scrollto(window.location.hash)
      }
    }
  });

  /**
   * Hero type effect
   */
  const typedEl = select('.typed')
  let typedInstance = null
  const initTyped = () => {
    if (!typedEl) return
    const items = (typedEl.getAttribute('data-typed-items') || '')
      .split(',')
      .map(item => item.trim())
      .filter(Boolean)
    if (typedInstance) {
      typedInstance.destroy()
      typedInstance = null
    }
    typedEl.textContent = ''
    if (prefersReducedMotion()) {
      typedEl.textContent = items[0] || ''
      return
    }
    if (items.length) {
      typedInstance = new Typed('.typed', {
        strings: items,
        loop: true,
        typeSpeed: 50,
        backSpeed: 50,
        backDelay: 2000
      })
    }
  }
  initTyped()

  document.addEventListener('i18n:change', () => {
    initTyped()
    closeMobileNav()
  })

  /**
   * Dynamic copyright year
   */
  const yearEl = select('#copyrightYear')
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear()
  }

  /**
   * Animation on scroll
   */
  window.addEventListener('load', () => {
    AOS.init({
      duration: 1000,
      easing: 'ease-in-out',
      once: true,
      mirror: false,
      disable: prefersReducedMotion()
    })
  })

})()

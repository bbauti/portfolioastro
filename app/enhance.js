// Progressive enhancement: live local time and the copy-email button. The page works without it.
{
  // iOS only applies :active while a touch listener exists.
  addEventListener('touchstart', () => {}, { passive: true })
  const motion = matchMedia('(prefers-reduced-motion: no-preference)')

  const clock = document.querySelector('[data-clock]')
  if (clock) {
    const zone = clock.dataset.clock
    const format = new Intl.DateTimeFormat('en-GB', { timeZone: zone, hour: '2-digit', minute: '2-digit' })
    const hours = new Intl.NumberFormat('en', { style: 'unit', unit: 'hour', unitDisplay: 'long', maximumFractionDigits: 2 })
    // Minutes Buenos Aires is ahead of the visitor's clock (negative when behind).
    const gap = (now) => Math.round((new Date(now.toLocaleString('en-US', { timeZone: zone })) - new Date(now.toLocaleString('en-US'))) / 60000)
    let timer
    const tick = (soft) => {
      const now = new Date()
      const diff = gap(now)
      clock.textContent = format.format(now)
      clock.dateTime = now.toISOString()
      // An unparseable date in some engine hides the tooltip rather than claiming the same time.
      clock.classList.toggle('tip', Number.isFinite(diff))
      clock.dataset.tip = diff ? `${hours.format(Math.abs(diff) / 60)} ${diff > 0 ? 'ahead of' : 'behind'} you` : 'Same time as you'
      // The new minute settles out of a soft blur; never on first paint.
      if (soft && motion.matches) clock.animate({ filter: ['blur(3px)', 'none'], opacity: [0.3, 1] }, { duration: 420, easing: 'cubic-bezier(.23,1,.32,1)' })
      clearTimeout(timer)
      timer = setTimeout(() => tick(true), 60000 - (now % 60000))
    }
    tick()
    addEventListener('pageshow', (e) => e.persisted && tick())
  }

  // Back to home goes through history when home is the previous entry: bfcache restores it at once, scroll included.
  const back = document.querySelector('.back')
  back?.addEventListener('click', (e) => {
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    const prev = window.navigation ? navigation.entries()[navigation.currentEntry.index - 1]?.url : history.length > 1 && document.referrer
    if (prev === back.href) {
      e.preventDefault()
      history.back()
    }
  })

  // With a mouse, one platter per list glides from row to row instead of each row lighting its own.
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    for (const list of document.querySelectorAll('.rows')) {
      const off = () => list.removeAttribute('data-on')
      list.dataset.glide = ''
      list.addEventListener('pointerover', (e) => {
        const row = e.target.closest('a.row')
        if (!row) return off()
        list.toggleAttribute('data-instant', !list.hasAttribute('data-on'))
        list.style.setProperty('--y', `${row.offsetTop}px`)
        list.style.setProperty('--h', `${row.offsetHeight}px`)
        list.dataset.on = ''
      })
      list.addEventListener('pointerleave', off)
      addEventListener('pagehide', off)
    }
  }

  const status = document.querySelector('[data-copy-status]')
  const hover = matchMedia('(hover: hover)')

  // execCommand still copies where the async Clipboard API is missing (plain HTTP, older Safari).
  // It has to run inside the tap itself, so it is never called after an await.
  const legacyCopy = (text) => {
    const focused = document.activeElement
    const area = Object.assign(document.createElement('textarea'), { value: text, readOnly: true })
    area.style.cssText = 'position:fixed;top:0;opacity:0;pointer-events:none'
    document.body.append(area)
    area.select()
    area.setSelectionRange(0, text.length)
    const ok = document.execCommand('copy')
    area.remove()
    focused?.focus({ preventScroll: true })
    return ok
  }

  for (const button of document.querySelectorAll('[data-copy]')) {
    const text = button.dataset.copy
    let timer
    const reset = () => {
      clearTimeout(timer)
      button.removeAttribute('data-copied')
      button.removeAttribute('data-failed')
      status.textContent = ''
    }
    const show = (state) => {
      reset()
      button.setAttribute(state, '')
      // A fresh text node after a beat, so repeated copies are announced again.
      setTimeout(() => (status.textContent = state === 'data-copied' ? 'Email address copied' : text), 60)
      // With a mouse resting on the button, wait for it to leave so the tooltip never flips back under it.
      timer = setTimeout(() => (hover.matches && button.matches(':hover') ? button.addEventListener('pointerleave', reset, { once: true }) : reset()), 1800)
    }
    const fallback = () => show(legacyCopy(text) ? 'data-copied' : 'data-failed')

    button.addEventListener('click', () => {
      if (!navigator.clipboard?.writeText) return fallback()
      navigator.clipboard.writeText(text).then(() => show('data-copied'), () => show('data-failed'))
    })
    // Tapping or clicking anywhere else, or Escape, dismisses it at once.
    addEventListener('pointerdown', (e) => button.contains(e.target) || reset())
    addEventListener('keydown', (e) => e.key === 'Escape' && reset())
  }
}

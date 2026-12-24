(() => {
  const key = 'doka.cookieNotice.dismissed'

  function wasDismissed() {
    try {
      return localStorage.getItem(key) === '1'
    } catch {
      return false
    }
  }

  if (wasDismissed()) return

  const notice = document.createElement('aside')
  notice.className = 'cookie-notice'
  notice.setAttribute('aria-label', 'Уведомление о cookie')
  notice.innerHTML = `
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24"
         fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round">
      <path d="M21.8 13A10 10 0 1 1 11 2.1a5 5 0 0 0 5.5 5.5 5 5 0 0 0 5.3 5.4Z"/>
      <path d="M7.5 9h.01M12.5 12h.01M8.5 15.5h.01M15.5 16.5h.01"
            stroke-width="2.5" stroke-linecap="round"/>
    </svg>
    <div>
      <p>Мы используем файлы cookie для статистики посещений.</p>
      <a href="/privacy#website" target="_blank" rel="noopener">Политика конфиденциальности</a>
    </div>
    <button type="button">Понятно</button>
  `

  function closeNotice() {
    notice.remove()
    window.removeEventListener('storage', syncNotice)
    window.removeEventListener('pageshow', syncNotice)
  }

  function syncNotice() {
    if (wasDismissed()) closeNotice()
  }

  notice.querySelector('button').addEventListener('click', () => {
    closeNotice()
    try {
      localStorage.setItem(key, '1')
    } catch {
      // Если хранилище недоступно, закрываем уведомление только на текущей странице.
    }
  })

  window.addEventListener('storage', syncNotice)
  window.addEventListener('pageshow', syncNotice)
  document.body.appendChild(notice)
})()

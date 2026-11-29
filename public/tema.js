// Tema antes de pintar (sin parpadeo): el elegido por el usuario o, si no hay, el del sistema.
// Fichero aparte (no inline) para que una futura Content-Security-Policy no tenga que permitir scripts inline.
(function () {
  var t = null
  try { t = localStorage.getItem('fartucando:tema') } catch { /* almacenamiento bloqueado: se usa el del sistema */ }
  if (t !== 'light' && t !== 'dark') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  document.documentElement.classList.toggle('dark', t === 'dark')
  document.querySelector('meta[name="theme-color"]').setAttribute('content', t === 'dark' ? '#3a3529' : '#e2d1a2')
})()

// ─── Content data ────────────────────────────────────────────────────────
const HERO_MOMENTS = [
  'Qatar, 2024',
  'FIA Prize Giving, 2024',
  'Miami GP, 2024',
  'Monaco, 2023',
  'Britain, 2025',
  'Battersea, 2024',
  'High Performance Gala, 2024',
  'Barcelona, 2024',
  'Austria, 2020',
  'US, 2024',
]

const HELMETS = [
  { name: 'Discoball', year: 2025 },
  { name: 'Dark Glitter', year: 2025 },
  { name: 'Season', year: 2025 },
  { name: 'Porcelain', year: 2024 },
  { name: 'Japan', year: 2024 },
  { name: 'GIF', year: 2024 },
  { name: 'Dark Mode', year: 2024 },
  { name: 'Season', year: 2024 },
  { name: 'Race', year: 2023 },
  { name: 'Las Vegas', year: 2023 },
  { name: 'Chrome', year: 2023 },
  { name: 'Beachball', year: 2023 },
  { name: 'Basketball', year: 2022 },
  { name: 'Season', year: 2021 },
  { name: 'Silverstone', year: 2020 },
  { name: 'Season', year: 2019 },
]

// ─── Render galleries ────────────────────────────────────────────────────
const momentsGallery = document.getElementById('momentsGallery')
momentsGallery.innerHTML = HERO_MOMENTS.map(
  (caption) => `<div class="photo-card"><span class="caption">${caption}</span></div>`
).join('')

const helmetGallery = document.getElementById('helmetGallery')
helmetGallery.innerHTML = HELMETS.map(
  (h) => `
    <div class="photo-card" style="width:160px;height:200px;display:flex;flex-direction:column;">
      <div style="flex:1;"></div>
      <div class="caption" style="position:static;background:none;">
        <p style="margin:0;font-weight:700;">${h.name}</p>
        <p style="margin:2px 0 0;color:rgba(255,255,255,0.5);font-size:0.85rem;">${h.year}</p>
      </div>
    </div>`
).join('')

// ─── Mobile nav toggle ───────────────────────────────────────────────────
const navToggle = document.getElementById('navToggle')
const navMobile = document.getElementById('navMobile')

navToggle.addEventListener('click', () => {
  const isOpen = navMobile.classList.toggle('open')
  navToggle.classList.toggle('open', isOpen)
  navToggle.setAttribute('aria-expanded', String(isOpen))
})

navMobile.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navMobile.classList.remove('open')
    navToggle.classList.remove('open')
    navToggle.setAttribute('aria-expanded', 'false')
  })
})

// ─── Sign-up form ────────────────────────────────────────────────────────
const signupForm = document.getElementById('signupForm')
const signupSuccess = document.getElementById('signupSuccess')

signupForm.addEventListener('submit', (e) => {
  e.preventDefault()
  signupForm.hidden = true
  signupSuccess.hidden = false
})

// ─── Footer year ─────────────────────────────────────────────────────────
document.getElementById('year').textContent = new Date().getFullYear()

import { $, $$, imgSrc, store, switchScreen, sanitize, sanitizeAttr } from '../utils.js'
import { fetchDetail } from '../api.js'
import { getHist, isFav, toggleFav } from '../store.js'
import { ICONS } from '../icons.js'

function renderSkeletonDetail() {
  return `<div class="detail-layout">
    <div class="detail-poster"><div class="skeleton skeleton-poster" style="width:100%;max-width:260px"></div></div>
    <div class="detail-info">
      <div class="skeleton skeleton-line" style="height:28px;width:200px;margin-bottom:12px"></div>
      <div class="skeleton skeleton-line" style="height:16px;width:120px;margin-bottom:16px"></div>
      <div class="skeleton skeleton-line" style="height:14px;width:100%;margin-bottom:8px"></div>
      <div class="skeleton skeleton-line" style="height:14px;width:90%;margin-bottom:8px"></div>
      <div class="skeleton skeleton-line" style="height:14px;width:70%"></div>
    </div>
  </div>`
}

export async function loadDetail(slug) {
  store.prevScreen = store.screen
  const container = $('#screen-detail')
  container.innerHTML = renderSkeletonDetail()
  switchScreen('detail')
  window.scrollTo({ top: 0, behavior: 'smooth' })
  store.currentSlug = slug
  try {
    const data = await fetchDetail(slug)
    if (store.screen !== 'detail') return
    if (!data || !data.movie) { container.innerHTML = '<div class="empty">Không tìm thấy phim</div>'; return }
    renderDetail(data.movie, data.episodes || [])
  } catch (err) {
    console.error(err)
    container.innerHTML = `<div class="error-state">
      <div class="error-icon">${ICONS.wifiOff}</div>
      <div class="error-title">Không thể tải thông tin phim</div>
      <div class="error-hint">Vui lòng kiểm tra kết nối mạng và thử lại</div>
      <button class="retry-btn" onclick="location.reload()">Thử lại</button>
    </div>`
  }
}

function renderDetail(movie, episodes) {
  const container = $('#screen-detail')
  store.currentMovie = movie
  store.episodes = episodes
  store.serverIdx = 0
  store.epIdx = 0

  const poster = imgSrc(movie.poster_url || movie.thumb_url || movie.poster || movie.thumb)
  const favIcon = isFav(movie.slug) ? ICONS.starFilled : ICONS.star
  const tags = [movie.year]
  if (Array.isArray(movie.country)) movie.country.forEach(c => tags.push(c.name))
  if (movie.quality) tags.push(movie.quality)
  if (movie.lang) tags.push(movie.lang)
  if (movie.time) tags.push(movie.time)

  let html = `<div class="detail-split"><div class="detail-left"><div class="detail-hero"><div class="detail-backdrop" style="background-image:url('${sanitizeAttr(poster)}')"></div><div class="detail-layout"><div class="detail-poster" data-name="${sanitizeAttr(movie.name || '')}"><img src="${poster}" alt="${sanitizeAttr(movie.name || '')}" width="260" height="390" loading="lazy" decoding="async" onerror="this.style.display='none'"></div>`
  html += `<div class="detail-info"><div class="detail-title-row">`
  html += `<h2>${sanitize(movie.name || '')}</h2>`
  html += `<button class="fav-btn" data-slug="${sanitizeAttr(movie.slug || '')}" aria-label="Yêu thích">${favIcon}</button></div>`
  html += `<button class="fav-fab" data-slug="${sanitizeAttr(movie.slug || '')}" aria-label="Yêu thích">${favIcon}</button>`
  if (tags.some(Boolean)) {
    html += '<div class="tags">' + tags.filter(Boolean).map(t => `<span>${sanitize(t)}</span>`).join('') + '</div>'
  }
  html += `<div class="desc">${sanitize(movie.content || movie.description || 'Chưa có mô tả')}</div></div></div></div></div>`

  html += '<div class="detail-right">'

  if (episodes.length) {
    html += '<div class="episode-section"><div class="episode-panel">'
    if (episodes.length > 1) {
      html += '<select id="server-select" aria-label="Chọn server">'
      for (let s = 0; s < episodes.length; s++) {
        html += `<option value="${s}">${sanitize(episodes[s].server_name || 'Server ' + (s + 1))}</option>`
      }
      html += '</select>'
    }
    for (let s = 0; s < episodes.length; s++) {
      const ep = episodes[s]
      const data = ep.server_data || []
      html += `<div class="server-block${s === 0 ? ' active' : ''}" data-server="${s}">`
      html += `<div class="server-name" data-server="${s}">${sanitize(ep.server_name || 'Server ' + (s + 1))}</div>`
      html += '<div class="episode-grid">'
      for (let e = 0; e < data.length; e++) {
        html += `<div class="episode-btn" data-server="${s}" data-ep="${e}">${sanitize(data[e].name || 'Tập ' + (e + 1))}</div>`
      }
      html += '</div></div>'
    }
    html += '</div></div>'
  } else {
    html += '<div class="empty">Chưa có tập phim</div>'
  }
  html += '</div></div>'
  container.innerHTML = html

  const serverSel = container.querySelector('#server-select')
  if (serverSel) {
    serverSel.addEventListener('change', () => {
      const sel = serverSel.value
      container.querySelectorAll('.server-block').forEach(b => {
        b.classList.toggle('active', b.dataset.server === sel)
      })
    })
  }

  const h = getHist()
  const he = h[movie.slug]
  if (he) {
    const ep = container.querySelector(`.episode-btn[data-server="${he.serverIdx}"][data-ep="${he.epIdx}"]`)
    if (ep) { ep.classList.add('focused'); ep.textContent += ' • Đang xem' }
  }
}

export function handleDetailClick(e) {
  const fav = e.target.closest('.fav-btn, .fav-fab')
  if (fav) {
    const slug = fav.dataset.slug
    if (slug) {
      toggleFav(slug, store.currentMovie)
      const icon = isFav(slug) ? ICONS.starFilled : ICONS.star
      $$('.fav-btn, .fav-fab').forEach(el => { if (el.dataset.slug === slug) el.innerHTML = icon })
    }
    return null
  }
  const ep = e.target.closest('.episode-btn')
  if (ep) {
    const serverIdx = parseInt(ep.dataset.server)
    const epIdx = parseInt(ep.dataset.ep)
    if (!isNaN(serverIdx) && !isNaN(epIdx)) {
      return { action: 'play', serverIdx, epIdx }
    }
  }
  return null
}

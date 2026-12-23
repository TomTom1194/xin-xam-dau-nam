const PETALS = ['#ffc72c', '#d3202c', '#fff6dc', '#ff7f98']

// Cánh hoa tung ra từ giữa phần tử host (host cần position: relative)
export function scatter(host) {
  if (!host) return
  for (let i = 0; i < 34; i++) {
    const el = document.createElement('i')
    el.className = 'petal'
    el.style.background = PETALS[i % PETALS.length]
    host.append(el)
    const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.6
    const d = 130 + Math.random() * 190
    const x = Math.cos(a) * d
    const y = Math.sin(a) * d
    const spin = (Math.random() - 0.5) * 900
    const remove = () => el.remove()
    el.animate(
      [
        { transform: 'translate3d(0,0,0) rotate(0deg) scale(.4)', opacity: 1, easing: 'cubic-bezier(.1,.7,.4,1)' },
        {
          transform: `translate3d(${x}px,${y}px,0) rotate(${spin * 0.6}deg) scale(1)`,
          opacity: 1, offset: 0.35, easing: 'cubic-bezier(.4,0,.8,.7)',
        },
        { transform: `translate3d(${x * 1.25}px,${y + 330}px,0) rotate(${spin}deg) scale(.9)`, opacity: 0 },
      ],
      { duration: 1900 + Math.random() * 1100, fill: 'forwards' },
    ).finished.then(remove, remove)
  }
}

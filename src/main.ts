import './style.css'

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <header class="site-header" id="top">
    <nav class="nav container" aria-label="Main navigation">
      <a class="brand" href="#top" aria-label="FitZone home">
        <span class="brand-mark"><span></span></span>
        <span>FIT<span>ZONE</span></span>
      </a>
      <button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false">
        <span></span><span></span>
      </button>
      <div class="nav-links">
        <a class="active" href="#top">Home</a>
        <a href="#programs">Programs</a>
        <a href="#trainers">Trainers</a>
        <a href="#pricing">Pricing</a>
        <a href="#schedule">Schedule</a>
      </div>
      <button class="button button-small nav-cta" data-open-trial>Join now <span>↗</span></button>
    </nav>
  </header>

  <main>
    <section class="hero-section">
      <div class="hero-grid container">
        <div class="hero-copy">
          <p class="eyebrow"><span></span> Your strongest version starts here</p>
          <h1>BUILD YOUR<br><em>BEST</em> SELF.</h1>
          <p class="hero-description">Expert coaching, serious equipment and a community built to keep you moving. No shortcuts. Just real progress.</p>
          <div class="hero-actions">
            <button class="button" data-open-trial>Start free trial <span>↗</span></button>
            <a class="text-link" href="#programs">Explore programs <span>↓</span></a>
          </div>
          <div class="social-proof">
            <div class="avatars" aria-hidden="true">
              <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80" alt="">
              <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80" alt="">
              <img src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=80&q=80" alt="">
            </div>
            <div><strong>4.9</strong><div class="stars">★★★★★</div><p>from 240+ members</p></div>
          </div>
        </div>

        <div class="hero-visual">
          <div class="hero-number">01</div>
          <div class="hero-image-wrap">
            <img src="/images/hero.jpg" alt="Athlete training with dumbbells">
          </div>
          <div class="live-card">
            <span class="live-dot"></span>
            <div><small>Members in gym</small><strong>38</strong></div>
            <div class="mini-chart" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
          </div>
        </div>
      </div>
      <div class="ticker" aria-label="Gym benefits">
        <div class="ticker-track">
          <span>STRENGTH</span><b>✦</b><span>ENDURANCE</span><b>✦</b><span>RECOVERY</span><b>✦</b><span>COMMUNITY</span><b>✦</b>
          <span>STRENGTH</span><b>✦</b><span>ENDURANCE</span><b>✦</b><span>RECOVERY</span><b>✦</b><span>COMMUNITY</span><b>✦</b>
        </div>
      </div>
    </section>

    <section class="programs section" id="programs">
      <div class="container">
        <div class="section-heading">
          <div><p class="eyebrow"><span></span> Find your focus</p><h2>TRAIN WITH <em>PURPOSE</em></h2></div>
          <a class="text-link" href="#schedule">View full schedule <span>↗</span></a>
        </div>
        <div class="program-grid">
          <article class="program-card large">
            <img src="/images/strength.jpg" alt="Weight training in the gym">
            <div class="program-overlay"></div>
            <div class="program-content"><span>01</span><h3>Strength<br>training</h3><p>Build power. Move better.</p><a href="#pricing" aria-label="Explore strength training">↗</a></div>
          </article>
          <article class="program-card">
            <img src="/images/hiit.jpg" alt="Group fitness class">
            <div class="program-overlay"></div>
            <div class="program-content"><span>02</span><h3>HIIT<br>conditioning</h3><p>Push past limits.</p><a href="#pricing" aria-label="Explore HIIT conditioning">↗</a></div>
          </article>
          <article class="program-card">
            <img src="/images/mobility.jpg" alt="Yoga mobility session">
            <div class="program-overlay"></div>
            <div class="program-content"><span>03</span><h3>Mobility &<br>recovery</h3><p>Move with confidence.</p><a href="#pricing" aria-label="Explore mobility and recovery">↗</a></div>
          </article>
        </div>
      </div>
    </section>

    <section class="schedule section" id="schedule">
      <div class="container">
        <div class="schedule-heading">
          <div><p class="eyebrow"><span></span> This week</p><h2>CLASS <em>SCHEDULE</em></h2></div>
          <div class="day-tabs" role="tablist" aria-label="Class schedule days">
            <button class="active" type="button" data-day="Mon" role="tab">Mon</button>
            <button type="button" data-day="Tue" role="tab">Tue</button>
            <button type="button" data-day="Wed" role="tab">Wed</button>
            <button type="button" data-day="Thu" role="tab">Thu</button>
            <button type="button" data-day="Fri" role="tab">Fri</button>
          </div>
        </div>
        <div class="schedule-list" id="schedule-list"></div>
      </div>
    </section>

    <section class="trainers section" id="trainers">
      <div class="container">
        <div class="section-heading">
          <div><p class="eyebrow"><span></span> Meet the team</p><h2>COACHES WHO <em>CARE</em></h2></div>
          <p class="heading-note">Certified experts invested in your progress.</p>
        </div>
        <div class="trainer-grid">
          <article class="trainer-card">
            <div class="trainer-image"><img src="/images/hero.jpg" alt="Alex Morgan, strength coach"><span>01</span></div>
            <h3>Alex Morgan</h3><p>Strength & conditioning</p>
          </article>
          <article class="trainer-card">
            <div class="trainer-image"><img src="/images/maya.jpg" alt="Maya Chen, HIIT coach"><span>02</span></div>
            <h3>Maya Chen</h3><p>HIIT & performance</p>
          </article>
          <article class="trainer-card">
            <div class="trainer-image"><img src="/images/jordan.jpg" alt="Jordan Lee, mobility coach"><span>03</span></div>
            <h3>Jordan Lee</h3><p>Mobility & recovery</p>
          </article>
        </div>
      </div>
    </section>

    <section class="pricing section" id="pricing">
      <div class="container">
        <div class="pricing-heading">
          <div><p class="eyebrow"><span></span> Simple memberships</p><h2>CHOOSE YOUR <em>PLAN</em></h2></div>
          <div class="billing-toggle" aria-label="Billing period">
            <button class="active" type="button" data-billing="monthly">Monthly</button>
            <button type="button" data-billing="annual">Annual <span>Save 20%</span></button>
          </div>
        </div>
        <div class="price-grid">
          <article class="price-card">
            <p class="plan-name">Essential</p><p class="plan-copy">Build a consistent routine.</p>
            <div class="price"><span>₹</span><strong data-monthly="1499" data-annual="1199">1499</strong><small>/ month</small></div>
            <ul><li>Gym floor access</li><li>2 group classes / month</li><li>Member app & workout log</li><li>Monthly progress check</li></ul>
            <button class="button button-outline" data-open-trial>Choose essential <span>↗</span></button>
          </article>
          <article class="price-card featured">
            <div class="popular">Most popular</div>
            <p class="plan-name">Performance</p><p class="plan-copy">For members ready to level up.</p>
            <div class="price"><span>₹</span><strong data-monthly="2499" data-annual="1999">2499</strong><small>/ month</small></div>
            <ul><li>Unlimited gym access</li><li>Unlimited group classes</li><li>Personalised monthly plan</li><li>AI coaching & insights</li><li>Nutrition starter guide</li></ul>
            <button class="button" data-open-trial>Choose performance <span>↗</span></button>
          </article>
          <article class="price-card">
            <p class="plan-name">Elite</p><p class="plan-copy">Maximum support. Maximum results.</p>
            <div class="price"><span>₹</span><strong data-monthly="4499" data-annual="3599">4499</strong><small>/ month</small></div>
            <ul><li>Everything in Performance</li><li>4 PT sessions / month</li><li>Body composition tracking</li><li>Priority class booking</li><li>Recovery suite access</li></ul>
            <button class="button button-outline" data-open-trial>Choose elite <span>↗</span></button>
          </article>
        </div>
      </div>
    </section>

    <section class="testimonial section">
      <div class="container testimonial-grid">
        <div class="testimonial-image"><img src="/images/testimonial.jpg" alt="FitZone member training"></div>
        <blockquote>
          <span class="quote-mark">“</span>
          <p>FitZone changed more than my training. It gave me a routine I actually look forward to—and a team that keeps me accountable.</p>
          <footer><strong>Rohan Kapoor</strong><span>Member since 2024</span></footer>
          <div class="quote-nav"><button type="button" aria-label="Previous testimonial">←</button><span>01 / 03</span><button type="button" aria-label="Next testimonial">→</button></div>
        </blockquote>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="container footer-main">
      <div class="footer-brand">
        <a class="brand" href="#top"><span class="brand-mark"><span></span></span><span>FIT<span>ZONE</span></span></a>
        <p>Stronger starts here.</p>
      </div>
      <div><h3>Visit</h3><p>12 Sports Avenue<br>Indiranagar, Bengaluru</p></div>
      <div><h3>Hours</h3><p>Mon–Sat: 5am–11pm<br>Sun: 6am–9pm</p></div>
      <div><h3>Follow</h3><div class="socials"><a href="#">IG</a><a href="#">YT</a><a href="#">IN</a></div></div>
    </div>
    <div class="container footer-bottom"><span>© 2026 FitZone</span><div><a href="#">Privacy</a><a href="#">Terms</a></div></div>
  </footer>

  <dialog class="trial-dialog" id="trial-dialog">
    <button class="dialog-close" type="button" aria-label="Close">×</button>
    <p class="eyebrow"><span></span> Free 7-day trial</p>
    <h2>LET’S GET <em>STARTED</em></h2>
    <form id="trial-form">
      <label>Full name<input name="name" required placeholder="Your name"></label>
      <label>Phone number<input name="phone" required type="tel" placeholder="+91 98765 43210"></label>
      <label>Fitness goal<select name="goal"><option>Build strength</option><option>Lose weight</option><option>Improve fitness</option><option>Mobility & recovery</option></select></label>
      <button class="button" type="submit">Book my trial <span>↗</span></button>
    </form>
  </dialog>
`

const schedules: Record<string, Array<{time:string; name:string; type:string; coach:string; spots:string}>> = {
  Mon: [
    {time:'06:00', name:'Strength Foundations', type:'Strength', coach:'Alex', spots:'8 spots'},
    {time:'07:30', name:'Morning HIIT', type:'HIIT', coach:'Maya', spots:'4 spots'},
    {time:'18:00', name:'Barbell Club', type:'Strength', coach:'Alex', spots:'6 spots'},
  ],
  Tue: [
    {time:'06:30', name:'Mobility Flow', type:'Recovery', coach:'Jordan', spots:'10 spots'},
    {time:'12:00', name:'Lunch Break HIIT', type:'HIIT', coach:'Maya', spots:'5 spots'},
    {time:'19:00', name:'Upper Body Build', type:'Strength', coach:'Alex', spots:'3 spots'},
  ],
  Wed: [
    {time:'07:00', name:'Conditioning Circuit', type:'HIIT', coach:'Maya', spots:'7 spots'},
    {time:'17:30', name:'Yoga & Reset', type:'Recovery', coach:'Jordan', spots:'9 spots'},
    {time:'18:30', name:'Lower Body Power', type:'Strength', coach:'Alex', spots:'4 spots'},
  ],
  Thu: [
    {time:'06:00', name:'Strength Foundations', type:'Strength', coach:'Alex', spots:'8 spots'},
    {time:'08:00', name:'Mobility Flow', type:'Recovery', coach:'Jordan', spots:'12 spots'},
    {time:'18:30', name:'Full Body HIIT', type:'HIIT', coach:'Maya', spots:'2 spots'},
  ],
  Fri: [
    {time:'06:30', name:'Morning HIIT', type:'HIIT', coach:'Maya', spots:'5 spots'},
    {time:'17:00', name:'Weekender Strength', type:'Strength', coach:'Alex', spots:'6 spots'},
    {time:'18:30', name:'Recovery Flow', type:'Recovery', coach:'Jordan', spots:'10 spots'},
  ],
}

function renderSchedule(day: string) {
  const list = document.querySelector<HTMLDivElement>('#schedule-list')!
  list.innerHTML = schedules[day].map((item, index) => `
    <article class="schedule-row">
      <span class="schedule-time">${item.time}</span>
      <span class="schedule-index">${String(index + 1).padStart(2, '0')}</span>
      <div class="schedule-name"><h3>${item.name}</h3><p>${item.type} · with ${item.coach}</p></div>
      <span class="spots">${item.spots}</span>
      <button type="button" data-open-trial>Book <span>↗</span></button>
    </article>
  `).join('')
  bindTrialButtons()
}

renderSchedule('Mon')

document.querySelectorAll<HTMLButtonElement>('[data-day]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-day]').forEach(tab => tab.classList.remove('active'))
    button.classList.add('active')
    renderSchedule(button.dataset.day!)
  })
})

document.querySelectorAll<HTMLButtonElement>('[data-billing]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-billing]').forEach(tab => tab.classList.remove('active'))
    button.classList.add('active')
    const period = button.dataset.billing!
    document.querySelectorAll<HTMLElement>('.price strong').forEach(price => {
      price.textContent = price.dataset[period]!
    })
  })
})

const dialog = document.querySelector<HTMLDialogElement>('#trial-dialog')!
function bindTrialButtons() {
  document.querySelectorAll<HTMLElement>('[data-open-trial]').forEach(button => {
    button.onclick = () => dialog.showModal()
  })
}
bindTrialButtons()

dialog.querySelector('.dialog-close')!.addEventListener('click', () => dialog.close())
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close()
})

document.querySelector<HTMLFormElement>('#trial-form')!.addEventListener('submit', event => {
  event.preventDefault()
  const form = event.currentTarget as HTMLFormElement
  const submit = form.querySelector<HTMLButtonElement>('button')!
  submit.innerHTML = 'Trial request sent ✓'
  submit.disabled = true
  setTimeout(() => {
    dialog.close()
    form.reset()
    submit.innerHTML = 'Book my trial <span>↗</span>'
    submit.disabled = false
  }, 1400)
})

const menuToggle = document.querySelector<HTMLButtonElement>('.menu-toggle')!
const navLinks = document.querySelector<HTMLDivElement>('.nav-links')!
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') === 'true'
  menuToggle.setAttribute('aria-expanded', String(!open))
  navLinks.classList.toggle('open', !open)
})

document.querySelectorAll<HTMLAnchorElement>('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open')
    menuToggle.setAttribute('aria-expanded', 'false')
  })
})

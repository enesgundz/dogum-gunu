// ===== QUIZ DATA =====
const questions = [
  {
    image: 'fotolar/kalbin yarısı.JPG',
    question: 'Kalbin diğer yarısı?',
    options: ['kocam', 'diğer elim']
  },
  {
    image: 'fotolar/aşkım ne alıyor.JPG',
    question: 'Aşkım ne alıyor?',
    options: ['1.2 multijet doblo', 'americano']
  },
  {
    image: 'fotolar/aşkımın şapkası hangi renk.JPG',
    question: 'Aşkımın şapkası hangi renk?',
    options: ['yeşil', 'pembe']
  },
  {
    image: 'fotolar/bu mesaj neden yazıldı.JPG',
    question: 'Bu mesaj neden yazıldı?',
    options: ['kocam uyanmadığı için', 'diyet için']
  },
  {
    image: 'fotolar/bugün noldu.jpg',
    question: 'Bugün ne oldu?',
    options: ['alsancakta 5837 dk yol çalışması bekledik', 'keyifli bir yolculuk']
  },
  {
    image: 'fotolar/dondurma.JPG',
    question: 'Dondurma tam da..',
    options: ['istediğimiz gibiydi', 'beklediğimiz gibi değildi']
  },
  {
    image: 'fotolar/dondurmam neli.JPG',
    question: 'Benim dondurmam neliydi?',
    options: ['portakal ve vişne', 'portakal ve pekmez :D']
  },
  {
    image: 'fotolar/fotoğraftaki kim.JPG',
    question: 'Fotoğraftaki kim?',
    options: ['karın', 'karından başkası olsa galerinde başka kadın zaten olamazdı']
  },
  {
    image: 'fotolar/içeceğim ne.JPG',
    question: 'Neler oldu?',
    options: ['kocam kendininkini bitirip benimkini de içti', 'ben bitirip kocamınkini de içtim']
  },
  {
    image: 'fotolar/içecekler neli.JPG',
    question: 'İçecekler neli?',
    options: ['vişne suyu ve atom', 'atom ve nar suyu']
  },
  {
    image: 'fotolar/içeceklere noldu.JPG',
    question: 'İçeceklere ne oldu?',
    options: ['yarısını içip yol kenarına attık çünkü şiştik', 'yok ettik']
  },
  {
    image: 'fotolar/kupa.JPG',
    question: 'Neden bu kupa?',
    options: ['yanlış gitti (dünyanın en güzel hediyesi çünkü aşkım aldı)', 'tercih sebebi']
  },
  {
    image: 'fotolar/neyin anlaşması.JPG',
    question: 'Neyin Anlaşması?',
    options: ['sevr', 'sevgililiğimizi 1 yıl uzatma']
  },
  {
    image: 'fotolar/stickerin anlamı.jpg',
    question: 'Stickerin anlamı nedir?',
    options: ['arabanın koltuğu çok rahat', 'kocam var ve beni sonsuz sevdiği için keyfim yerinde']
  },
  {
    image: 'fotolar/yanımdaki kim.JPG',
    question: 'Yanımdaki Kim?',
    options: ['aşkım', 'biraderim']
  },
  {
    image: 'fotolar/yemekten sonra noldu.JPG',
    question: 'Yemekten sonra ne oldu?',
    options: ['kokoreç yedik', 'aşkım tırnakım kadar battığım için temizledi', 'ikisi de']
  },
  {
    image: 'fotolar/arabayı nereden teslim aldık.JPG',
    question: 'Arabayı nereden teslim aldık? (çok güzelsin aşkım)',
    options: ['buz pistinin yanından', 'almadık foto çekinip çıktık']
  }
];

// ===== STATE =====
let currentQuestion = 0;
let isAnswering = false;

// ===== DOM ELEMENTS =====
const introSection = document.getElementById('intro');
const quizSection = document.getElementById('quiz');
const resultsSection = document.getElementById('results');
const startBtn = document.getElementById('startBtn');
const quizStartBtn = document.getElementById('quizStartBtn');
const quizHeader = document.getElementById('quizHeader');
const quizGame = document.getElementById('quizGame');
const quizCard = document.getElementById('quizCard');
const quizImage = document.getElementById('quizImage');
const quizQuestion = document.getElementById('quizQuestion');
const quizOptions = document.getElementById('quizOptions');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const circleFill = document.getElementById('circleFill');
const scorePercent = document.getElementById('scorePercent');
const seeResultBtn = document.getElementById('seeResultBtn');
const seeResultWrap = document.getElementById('seeResultWrap');
const confettiCanvas = document.getElementById('confettiCanvas');
const confettiCtx = confettiCanvas.getContext('2d');

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  createParticles();
  createFloatingHearts();
  resizeConfettiCanvas();
  window.addEventListener('resize', resizeConfettiCanvas);

  // Preload images
  questions.forEach(q => {
    const img = new Image();
    img.src = q.image;
  });
});

// ===== PARTICLES =====
function createParticles() {
  const container = document.getElementById('particles');
  const count = 40;
  
  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div');
    particle.className = 'particle';
    
    const size = Math.random() * 3 + 1;
    const x = Math.random() * 100;
    const duration = Math.random() * 15 + 10;
    const delay = Math.random() * 15;
    const hue = Math.random() > 0.5 ? 330 + Math.random() * 30 : 40 + Math.random() * 20;
    
    particle.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${x}%;
      background: hsl(${hue}, 80%, 70%);
      box-shadow: 0 0 ${size * 3}px hsl(${hue}, 80%, 60%);
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
    `;
    
    container.appendChild(particle);
  }
}

// ===== FLOATING HEARTS =====
function createFloatingHearts() {
  const container = document.getElementById('floatingHearts');
  const hearts = ['❤️', '💕', '💗', '💖', '🩷', '♥️'];
  const count = 15;
  
  for (let i = 0; i < count; i++) {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    
    const x = Math.random() * 100;
    const size = 0.6 + Math.random() * 1;
    const duration = 12 + Math.random() * 18;
    const delay = Math.random() * 20;
    
    heart.style.cssText = `
      left: ${x}%;
      font-size: ${size}rem;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
    `;
    
    container.appendChild(heart);
  }
}

// ===== SECTION TRANSITIONS =====
function showSection(toShow) {
  document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  setTimeout(() => {
    toShow.classList.add('active');
    toShow.scrollTop = 0;
  }, 100);
}

// ===== START BUTTON → QUIZ INTRO =====
startBtn.addEventListener('click', () => {
  showSection(quizSection);
});

// ===== QUIZ START BUTTON → QUIZ GAME =====
quizStartBtn.addEventListener('click', () => {
  quizHeader.style.opacity = '0';
  quizHeader.style.transform = 'translateY(-20px)';
  quizHeader.style.transition = 'all 0.5s ease';
  
  setTimeout(() => {
    quizHeader.style.display = 'none';
    quizGame.style.display = 'block';
    loadQuestion(0);
  }, 500);
});

// ===== LOAD QUESTION =====
function loadQuestion(index) {
  isAnswering = false;
  currentQuestion = index;
  const q = questions[index];
  
  // Update progress
  const percent = ((index) / questions.length) * 100;
  progressFill.style.width = percent + '%';
  progressText.textContent = `${index + 1} / ${questions.length}`;
  
  // Exit current card
  quizCard.classList.remove('visible');
  quizCard.classList.add('exit');
  
  setTimeout(() => {
    // Set image
    quizImage.src = q.image;
    quizImage.onerror = () => {
      quizImage.src = '';
      quizImage.alt = 'Fotoğraf yüklenemedi';
    };
    
    // Set question
    quizQuestion.textContent = q.question;
    
    // Set options
    quizOptions.innerHTML = '';
    const labels = ['a', 'b', 'c', 'd'];
    
    q.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.type = 'button';
      btn.innerHTML = `
        <span class="option-label">${labels[i]}</span>
        <span class="option-text">${opt}</span>
      `;
      btn.addEventListener('click', () => handleAnswer(btn));
      quizOptions.appendChild(btn);
      
      // Staggered reveal
      setTimeout(() => btn.classList.add('visible'), 150 + i * 100);
    });
    
    // Show card
    quizCard.classList.remove('exit');
    requestAnimationFrame(() => {
      quizCard.classList.add('visible');
    });
  }, 400);
}

// ===== HANDLE ANSWER (no scoring, just move on) =====
function handleAnswer(selectedBtn) {
  if (isAnswering) return;
  isAnswering = true;
  
  const allBtns = quizOptions.querySelectorAll('.option-btn');
  
  // Disable all buttons
  allBtns.forEach(btn => btn.classList.add('disabled'));
  
  // Highlight selected option
  selectedBtn.classList.add('selected');
  
  // Next question or show "Sonucu Gör" button
  setTimeout(() => {
    if (currentQuestion < questions.length - 1) {
      loadQuestion(currentQuestion + 1);
    } else {
      // Last question answered — show "Sonucu Gör" button
      showSeeResultButton();
    }
  }, 1200);
}

// ===== SHOW "SONUCU GÖR" BUTTON =====
function showSeeResultButton() {
  // Fill progress to 100%
  progressFill.style.width = '100%';
  progressText.textContent = `${questions.length} / ${questions.length}`;
  
  // Fade out quiz card
  quizCard.classList.remove('visible');
  quizCard.classList.add('exit');
  
  setTimeout(() => {
    quizCard.style.display = 'none';
    seeResultWrap.style.display = 'flex';
    
    // Trigger animation
    requestAnimationFrame(() => {
      seeResultWrap.classList.add('visible');
    });
  }, 500);
}

// ===== SEE RESULT BUTTON CLICK =====
seeResultBtn.addEventListener('click', () => {
  showResults();
});

// ===== SHOW RESULTS =====
function showResults() {
  showSection(resultsSection);
  
  // Always 100%
  const percentage = 100;
  
  // Animate circle fill
  setTimeout(() => {
    const circumference = 2 * Math.PI * 85;
    const offset = circumference - (circumference * percentage / 100);
    circleFill.style.strokeDashoffset = offset;
  }, 800);
  
  // Animate percentage counter
  setTimeout(() => {
    animateCounter(scorePercent, 0, percentage, 2000);
  }, 800);
  
  // Start confetti
  setTimeout(() => {
    startConfetti();
  }, 1200);
  
  // Show personal message with a delay
  setTimeout(() => {
    const messageEl = document.getElementById('personalMessage');
    messageEl.style.display = 'block';
    requestAnimationFrame(() => {
      messageEl.classList.add('visible');
    });
  }, 3000);
}

// ===== ANIMATE COUNTER =====
function animateCounter(element, start, end, duration) {
  const startTime = performance.now();
  
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    
    // Ease out cubic
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.round(start + (end - start) * eased);
    
    element.textContent = current;
    
    if (progress < 1) {
      requestAnimationFrame(update);
    }
  }
  
  requestAnimationFrame(update);
}

// ===== CONFETTI =====
function resizeConfettiCanvas() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}

let confettiParticles = [];
let confettiRunning = false;

function startConfetti() {
  confettiRunning = true;
  confettiParticles = [];
  
  const colors = [
    '#e91e63', '#ff4081', '#f8bbd0', '#ffd700', '#ff6b9d',
    '#c2185b', '#ff80ab', '#ffab91', '#ff1744', '#d500f9'
  ];
  
  // Create particles in bursts
  for (let burst = 0; burst < 5; burst++) {
    setTimeout(() => {
      for (let i = 0; i < 60; i++) {
        confettiParticles.push({
          x: confettiCanvas.width / 2 + (Math.random() - 0.5) * 300,
          y: confettiCanvas.height * 0.3,
          vx: (Math.random() - 0.5) * 18,
          vy: -Math.random() * 18 - 5,
          color: colors[Math.floor(Math.random() * colors.length)],
          size: Math.random() * 8 + 3,
          rotation: Math.random() * 360,
          rotSpeed: (Math.random() - 0.5) * 10,
          gravity: 0.15 + Math.random() * 0.1,
          opacity: 1,
          shape: Math.random() > 0.5 ? 'rect' : 'circle'
        });
      }
    }, burst * 500);
  }
  
  renderConfetti();
  
  // Stop after 6 seconds
  setTimeout(() => {
    confettiRunning = false;
  }, 6000);
}

function renderConfetti() {
  confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  
  confettiParticles.forEach((p, i) => {
    p.x += p.vx;
    p.vy += p.gravity;
    p.y += p.vy;
    p.vx *= 0.99;
    p.rotation += p.rotSpeed;
    
    if (p.y > confettiCanvas.height) {
      p.opacity -= 0.02;
    }
    
    if (p.opacity <= 0) {
      confettiParticles.splice(i, 1);
      return;
    }
    
    confettiCtx.save();
    confettiCtx.translate(p.x, p.y);
    confettiCtx.rotate(p.rotation * Math.PI / 180);
    confettiCtx.globalAlpha = p.opacity;
    confettiCtx.fillStyle = p.color;
    
    if (p.shape === 'rect') {
      confettiCtx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
    } else {
      confettiCtx.beginPath();
      confettiCtx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
      confettiCtx.fill();
    }
    
    confettiCtx.restore();
  });
  
  if (confettiParticles.length > 0 || confettiRunning) {
    requestAnimationFrame(renderConfetti);
  } else {
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  }
}

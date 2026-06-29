const modal = document.getElementById('birthdayModal');
const backdrop = document.getElementById('modalBackdrop');
const magicButton = document.getElementById('magicButton');
const magicSurpriseModal = document.getElementById('magicSurpriseModal');
const gameWinnerModal = document.getElementById('gameWinnerModal');

// Photo Note Modal Elements
const photoNoteModal = document.getElementById('photoNoteModal');
const noteModalBackdrop = document.getElementById('noteModalBackdrop');
const noteModalText = document.getElementById('noteModalText');

// Big, Cute, Funny & Heart-Touching Note Matrix (Friends & Teachers)
const photoNotes = {
  1: "Oho! Nazar na lage! ✨ Yeh photo toh ek dum magazine cover jaisi lag rahi hai Pari. Isme tum sach me kisi real 'Pari' jaisi lag rahi ho (wo alag baat hai ki real life me tum thoda sa chudail jaisa behave karti ho 😂, par aaj birthday hai toh no burai!). Khuda kare tumhari ye cute aur million-dollar smile hamesha aise hi barkarar rahe. Vaise... jab hum pehli baar real life me milenge na, tab ye smile live dekhni hai mujhe. Phir mai kahunga—'Haaye, sach me Pari hi hai!' 👑✨",
  2: "Arey waah! Bhavya ke sath tumhari ye pic toh ek dum Jai-Veeru jaisi vibes de rahi hai! 👭💖 Suna hai sacche dost badi mushkil se milte hain, par Bhavya ko tum jaisi pagal dost mil gayi, bechari ka toh kismat hi palat gaya! 😂 Just kidding! Aap dono ki dosti sach me bohot pyaari hai. Ek dusre ki burai karna, saari gossip share karna, aur har mushkil me sath khade rehna... yehi toh real dosti hai. Is dosti ko hamesha aise hi sambhal kar rakhna, aur haan, Bhavya ko meri taraf se bolna ki aaj Pari se badi wali party vasool kare! 🍕🎉",
  3: "Yeh aap sabka poora squad toh ek dum Bollywood movie ke star cast jaisa lag raha hai! 😎🥳 Doston ke sath ki masti, wo bina baat ke thahake lagana, aur class me peeche baith kar dheere-dheere baatein karna—yehi sab toh life ke sabse best moments hote hain. Mujhe bohot achha lagta hai jajb tum apne doston ke sath ki itni khush hoti ho. Khuda kare aap sabka ye group hamesha aise hi hasta-khelta rahe aur aapki life me khushiyon ki kabhi koi kami na ho. Vaise, is group me sabse zyada shant kaun dikhta hai aur real me sabse bada shaitan kaun hai? 🤔💫",
  4: "Arey re, ye photo dekh kar toh mujhe lag raha hai ki mai kisi bohot hi shareef aur padhaku ladki ki website bana raha hoon! 📚🎓 Teacher ke samne ye jo ek dum innocent aur 'Yes Ma'am' wala face banaya hai na tumne, iski acting ke liye toh tumhe Oscar milna chahiye! 😂 But honestly Pari, teachers ka hamari life me hona ek bohot bada blessing hai. Unka guidance aur unka sath hume ek achha insaan banata hai. Is photo me tumhari respect aur unka aashirwad ek dum saaf dikh raha hai. Pyaari pic hai! ✨",
  5: "Another highly respectful and beautiful picture with your favorite teacher! 🌟 I am super proud of you, Pari. Tum chahe jitni bhi masti kar lo, par apne gurus aur teachers ke liye jo tumhare dil me respect hai, woh tumhari sabse achhi quality hai. Is pic me tum sach me ek ek dum ideal student lag rahi ho (chalo, thodi der ke liye maan lete hain! 😉). Hamesha aise hi apne badon ka aashirwad leti raho, life me bohot aage jaogi tum, meri duayein hamesha tumhare sath hain.",
  6: "Wow... school aur college life ki yaadein bhi kya cheez hoti hain na? 🥰 Jab hum bade ho jate hain toh yahi saari photos dekh kar lagta hai ki wo din kitne haseen the. Doston ki tiffin box khali karna, teachers se chhup kar hasna... ye sab ab ek pyara sa panna ban chuka hai aapki life ka. Mujhe khushi hai ki tumhare paas itne pyaare log hain life me jo iss jounery ko itna special banate hain. In yaadon ko hamesha apne dil ke ek special kone me mehfooz rakhna! 🎀🍭",
  7: "Last but definitely not the least! Yeh photo ek dum royal aur elegant vibes de rahi hai Pari. ✨ Ek taraf doston ka pyaar, dusri taraf teachers ka aashirwad... sach me tum bohot lucky ho! Aur hum sab bohot lucky hain ki hamari life me tum jaisi cute aur happy-go-lucky ladki hai. Iss birthday par Som ki bas yahi dua hai ki ye saal tumhari life ka sabse best aur magical saal ban jaye. Chal ab dher saara cake khao, bilkul moti ho jao (waise bhi ho thodi si 😂), aur jaldi se party ready ho jao! Happy Birthday once again, Pari! 🎂💫"
};

function showPhotoNote(id) {
  noteModalText.textContent = photoNotes[id];
  photoNoteModal.classList.add('active');
  noteModalBackdrop.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.classList.remove('active');
  backdrop.classList.remove('active');
  document.body.style.overflow = '';
}

function closeNoteModal() {
  photoNoteModal.classList.remove('active');
  noteModalBackdrop.classList.remove('active');
  document.body.style.overflow = '';
}

function openModal() {
  modal.classList.add('active');
  backdrop.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function handleBackdropClick(event) {
  if (event.target === backdrop) {
    closeModal();
  }
}

window.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    closeModal();
    closeNoteModal();
  }
});

function createMassiveConfetti() {
  const emojis = ['🎉', '💖', '✨', '🌸', '🥳', '🎂', '🌟', '🩷', '👑', '🎈'];
  const totalPieces = 60;

  for (let i = 0; i < totalPieces; i += 1) {
    const confetti = document.createElement('div');
    confetti.classList.add('confetti-piece');
    confetti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    
    const startX = window.innerWidth / 2;
    const startY = window.innerHeight / 2 + 100;
    
    confetti.style.left = `${startX}px`;
    confetti.style.top = `${startY}px`;
    confetti.style.fontSize = `${Math.random() * 24 + 18}px`;
    confetti.style.opacity = '1';
    confetti.style.transition = 'all 2000ms cubic-bezier(0.1, 0.8, 0.3, 1)';
    
    document.body.appendChild(confetti);

    const destinationX = (Math.random() - 0.5) * (window.innerWidth * 0.8);
    const destinationY = -(Math.random() * (window.innerHeight * 0.7)) - 50;
    const rotation = (Math.random() - 0.5) * 1000;

    requestAnimationFrame(() => {
      confetti.style.transform = `translate(${destinationX}px, ${destinationY}px) rotate(${rotation}deg)`;
      confetti.style.opacity = '0';
    });

    setTimeout(() => {
      confetti.remove();
    }, 2200);
  }
}

function openMagicSurprise() {
  magicSurpriseModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeMagicSurprise() {
  magicSurpriseModal.classList.remove('active');
  document.body.style.overflow = '';
}

function openWinnerModal() {
  gameWinnerModal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeWinnerModal() {
  gameWinnerModal.classList.remove('active');
  document.body.style.overflow = '';
}

magicButton.addEventListener('click', () => {
  createMassiveConfetti();
  setTimeout(() => {
    openMagicSurprise();
  }, 400);
});

// ================= NEW: AUTOMATIC "HAPPY BIRTHDAY PARI" POPPING ENGINE =================
const floatingContainer = document.getElementById('floatingBannerContainer');
const popupTexts = ["Happy Birthday Pari! 🎂", "Stay Blessed Pari ✨", "Pari Saxena 👑", "Som's Special Wishes ❤️", "Have a Blast! 🎉", "Cute Pari 🧸"];

function createFloatingBanner() {
  const banner = document.createElement('div');
  banner.classList.add('floating-birthday-banner');
  banner.textContent = popupTexts[Math.floor(Math.random() * popupTexts.length)];
  
  // Distribute across screen dimensions randomly
  const paddingOffset = 100;
  const x = Math.random() * (window.innerWidth - paddingOffset * 2) + paddingOffset;
  const y = Math.random() * (window.innerHeight - paddingOffset * 2) + paddingOffset;
  
  banner.style.left = `${x}px`;
  banner.style.top = `${y}px`;
  
  floatingContainer.appendChild(banner);
  
  setTimeout(() => {
    banner.remove();
  }, 4500);
}

// Spawns a floating neon birthday tribute text element every 4.5 seconds automatically
setInterval(createFloatingBanner, 4500);
// Trigger immediate instance on boot load
setTimeout(createFloatingBanner, 1500);

// ================= INTERACTIVE MINI GAME CONTROLLER =================
const canvas = document.getElementById('gameCanvas');
const basket = document.getElementById('gameBasket');
const scoreDisplay = document.getElementById('gameScore');
const startBtn = document.getElementById('startGameBtn');
let score = 0;
let gameInterval;
let gameActive = false;
let basketX = 50; 

canvas.addEventListener('mousemove', (e) => {
  if (!gameActive) return;
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  basketX = Math.max(5, Math.min(95, (x / rect.width) * 100));
  basket.style.left = `${basketX}%`;
});

canvas.addEventListener('touchmove', (e) => {
  if (!gameActive) return;
  const rect = canvas.getBoundingClientRect();
  const x = e.touches[0].clientX - rect.left;
  basketX = Math.max(5, Math.min(95, (x / rect.width) * 100));
  basket.style.left = `${basketX}%`;
});

function startCuteGame() {
  if (gameActive) return;
  score = 0;
  scoreDisplay.textContent = score;
  gameActive = true;
  startBtn.textContent = "Khelte Raho! 🕹️";
  startBtn.disabled = true;

  gameInterval = setInterval(() => {
    spawnFallingItem();
  }, 800);
}

function spawnFallingItem() {
  if (!gameActive) return;
  const item = document.createElement('div');
  item.classList.add('game-falling-obj');
  
  const isBomb = Math.random() < 0.2;
  item.textContent = isBomb ? '💣' : ['🎂', '💖', '🎁', '🌟', '🍬'][Math.floor(Math.random() * 5)];
  
  const randomX = Math.random() * 90 + 5;
  item.style.left = `${randomX}%`;
  item.style.top = '0px';
  canvas.appendChild(item);

  let currentY = 0;
  const fallSpeed = Math.random() * 3 + 3;

  const animationLoop = setInterval(() => {
    if (!gameActive) {
      clearInterval(animationLoop);
      item.remove();
      return;
    }
    currentY += fallSpeed;
    item.style.top = `${currentY}px`;

    if (currentY >= 310 && currentY <= 340) {
      const itemX = randomX;
      if (Math.abs(itemX - basketX) < 12) {
        clearInterval(animationLoop);
        item.remove();
        if (isBomb) {
          score = Math.max(0, score - 3);
          basket.textContent = '💥';
          setTimeout(() => basket.textContent = '🧺', 300);
        } else {
          score += 1;
        }
        scoreDisplay.textContent = score;

        if (score >= 20) {
          endCuteGame(true);
        }
      }
    }

    if (currentY > 350) {
      clearInterval(animationLoop);
      item.remove();
    }
  }, 20);
}

function endCuteGame(win) {
  gameActive = false;
  clearInterval(gameInterval);
  startBtn.disabled = false;
  startBtn.textContent = "Play Again 🔄";
  
  if (win) {
    createMassiveConfetti();
    
    let fireworkTimer = setInterval(() => {
      createMassiveConfetti();
    }, 450);

    setTimeout(() => {
      clearInterval(fireworkTimer);
    }, 3000);

    setTimeout(() => {
      openWinnerModal();
    }, 300);
  }
}

// ================= PERFORMANCE MOUSE TRAIL =================
const heartEmojis = ['💗', '💕', '💓', '💞', '💘'];
let lastMoveTime = 0;

window.addEventListener('mousemove', (event) => {
  const now = Date.now();
  if (now - lastMoveTime < 60) return; 
  lastMoveTime = now;

  const heart = document.createElement('div');
  heart.classList.add('heart-trail');
  heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
  heart.style.left = `${event.clientX}px`;
  heart.style.top = `${event.clientY}px`;
  heart.style.fontSize = `${Math.random() * 12 + 16}px`;
  
  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 1700);
});
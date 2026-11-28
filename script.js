/* MY DEAR — customize the code, memory text, and media paths below. */
const SECRET_CODE = "29112024"; // Change this to your chosen 8-digit code.
const CODE_HINT = "Its a DATE.";

const memories = [
  {
    title: "The Beginning",
    eyebrow: "OUR FIRST MEETING",
    paragraph: "We met through Snapchat, and I never expected a simple meeting to become something so meaningful. I had never truly trusted anyone before, always keeping a little distance from everyone. But somehow, with you, it felt different. For the first time, I felt safe around someone, without having to hide behind my walls or pretend to be someone else. I didn't know it then, but this was the beginning of a story that would become a part of me.",
    caption: "The moment our story began",
    photo: "SNAPCHAT.jpg",
    video: "VIDEO-1.mp4",
    layout: "layout-editorial"
  },
  {
    title: "Little Moments",
    eyebrow: "OUR DAILY ROUTINE",
    paragraph: "We fought more times than I can count, and sometimes you forgot the little things that stayed in my mind for days. Maybe what mattered deeply to me didn't always mean the same to you, and there were moments I wished you could remember the way I did. But even through our misunderstandings, I never stopped believing in you. I believed in your words, in us, and in the bond we shared. Not every moment was perfect, but even our imperfect moments became part of our story.",
    caption: "Little things, kept forever",
    photo: "PHOTO-2.jpg",
    video: "VIDEO-2.mp4",
    layout: "layout-journal"
  },
  {
    title: "Along the Way",
    eyebrow: "MY WISH",
    paragraph: "Along the way, all I ever wanted was to have you by my side. I wished we could keep sharing our days, our little talks, our silly fights, and all the moments that made us us. But deep down, I knew we couldn't be together forever, no matter how much I wished otherwise. Still, somewhere inside me, a tiny 0.01% of hope remains — a hope that life might surprise us someday, that our paths might cross again, and that for one more moment, everything would feel familiar. Maybe it's just a hope, but a part of me still holds on to it.",
    caption: "A moment along the way",
    photo: "PHOTO-3.jpg",
    video: "VIDEO-3.mp4",
    layout: "layout-film"
  },
  {
    title: "Still Here for you",
    eyebrow: "MY HEART",
    paragraph: "Even after all this time, there are parts of my heart that still remember you in ways I can't explain. I never looked for someone else to replace what we shared, nor did I ever think of our story as something that could simply be erased. You became a part of so many of my thoughts, so many little moments, that even silence sometimes reminds me of you. I don't know what tomorrow holds, or where life will take me, but what we shared will always have a place in my story. Some memories don't disappear; they quietly stay within us, changing the way we see the world forever.",
    caption: "Preserved through time",
    photo: "PHOTO-4.jpg",
    video: "VIDEO-4.mp4",
    layout: "layout-editorial"
  }
];

const finalLetter = [
  "You never knew how much the smallest things you did could mean to me. A simple message from you could turn an ordinary day into something I wanted to remember, and your words often stayed in my mind long after our conversations ended. You never knew how many times I reread our chats, how carefully I remembered the little things you told me, or how much I wished you would share even the most meaningless parts of your day with me. I never needed you to do something extraordinary. I just wanted to be a part of your ordinary life. Maybe I never found the right words to explain it, or maybe some feelings were simply too deep to be noticed.",
  "I know you will forget this day too . I know. Maybe, right now, I'm the one who wants this relationship more. I guess… I don't even know anymore. I just know that despite all my confusion, all my fears, and all the things I cannot explain, I still don't want you to go away from me.",
  
];

const toastMessages = [
  "A little moment worth keeping.",
  "Some memories never fade.",
  "A new page in our story.",
  "This moment deserves to stay.",
  "Two years, preserved through time."
];

const scenes = [...document.querySelectorAll(".scene")];
const startButton = document.getElementById("startButton");
const openCollection = document.getElementById("openCollection");
const codeDots = document.getElementById("codeDots");
const keypad = document.getElementById("keypad");
const codeFeedback = document.getElementById("codeFeedback");
const codeHint = document.getElementById("codeHint");
const memoryMount = document.getElementById("memoryMount");
const pageCounter = document.getElementById("pageCounter");
const progressBar = document.getElementById("progressBar");
const prevPage = document.getElementById("prevPage");
const nextPage = document.getElementById("nextPage");
const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toastMessage");
const photoLightbox = document.getElementById("photoLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("closeLightbox");

let enteredCode = "";
let currentMemory = 0;
let toastTimer = null;

codeHint.textContent = CODE_HINT;
buildDots();
buildKeypad();

function showScene(id) {
  scenes.forEach(scene => {
    scene.classList.toggle("scene-active", scene.id === id);
  });
  const active = document.getElementById(id);
  if (active) {
    const content = active.querySelector(".reveal");
    if (content) {
      content.classList.remove("reveal");
      void content.offsetWidth;
      content.classList.add("reveal");
    }
  }
}

startButton.addEventListener("click", () => {
  enteredCode = "";
  updateDots();
  codeFeedback.textContent = "";
  showScene("codeScene");
});

openCollection.addEventListener("click", () => {
  currentMemory = 0;
  renderMemory();
  showScene("book");
  showToast("A new page in our story.");
});

function buildDots() {
  codeDots.innerHTML = "";
  for (let i = 0; i < 8; i++) {
    const dot = document.createElement("span");
    dot.className = "code-dot";
    codeDots.appendChild(dot);
  }
}

function updateDots() {
  [...codeDots.children].forEach((dot, index) => dot.classList.toggle("filled", index < enteredCode.length));
}

function buildKeypad() {
  const keys = ["1","2","3","4","5","6","7","8","9","clear","0","back"];
  keypad.innerHTML = "";
  keys.forEach(key => {
    const button = document.createElement("button");
    button.className = "key";
    button.type = "button";
    button.textContent = key === "clear" ? "⌫" : key === "back" ? "←" : key;
    button.setAttribute("aria-label", key === "clear" ? "Clear all digits" : key === "back" ? "Delete last digit" : `Digit ${key}`);
    button.addEventListener("click", () => {
      if (key === "clear") enteredCode = "";
      else if (key === "back") enteredCode = enteredCode.slice(0, -1);
      else if (enteredCode.length < 8) enteredCode += key;
      updateDots();
      codeFeedback.textContent = "";
      if (enteredCode.length === 8) checkCode();
    });
    keypad.appendChild(button);
  });
}


function checkCode() {
  if (enteredCode.length !== 8) {
    codeFeedback.textContent = "Enter all eight digits.";
    return;
  }
  if (enteredCode === SECRET_CODE) {
    codeFeedback.textContent = "";
    showScene("welcome");
  } else {
    codeFeedback.textContent = "Did you forget the code. Try again.";
    const card = document.querySelector(".code-card");
    card.classList.remove("shake");
    void card.offsetWidth;
    card.classList.add("shake");
    enteredCode = "";
    updateDots();
  }
}

function renderMemory() {
  const item = memories[currentMemory];
  memoryMount.innerHTML = `
    <article class="memory-page ${item.layout}">
      <div class="memory-visual">
        <button class="photo-frame" type="button" aria-label="View photo larger">
          <img class="memory-photo" src="${item.photo}" alt="${item.caption}" loading="lazy">
        </button>
        <div class="memory-video-wrap">
          <video class="memory-video" src="${item.video}" autoplay muted loop playsinline preload="metadata"></video>
          <div class="video-label"><span>MEMORY FILM</span><span>LOOP</span></div>
        </div>
      </div>
      <div class="memory-copy">
        <p class="eyebrow">${item.eyebrow}</p>
        <h2>${item.title}</h2>
        <p>${item.paragraph}</p>
        <p class="memory-caption">${item.caption}</p>
      </div>
    </article>
  `;
  const photoButton = memoryMount.querySelector(".photo-frame");
  const image = memoryMount.querySelector(".memory-photo");
  photoButton.addEventListener("click", () => openPhoto(image.src, image.alt));
  const video = memoryMount.querySelector(".memory-video");
  video.addEventListener("error", () => {
    video.poster = "";
    video.style.background = "linear-gradient(135deg,#20170e,#110d08)";
  });
  pageCounter.textContent = `${String(currentMemory + 1).padStart(2, "0")} / ${String(memories.length).padStart(2, "0")}`;
  progressBar.style.width = `${((currentMemory + 1) / memories.length) * 100}%`;
  prevPage.disabled = currentMemory === 0;
  prevPage.style.opacity = currentMemory === 0 ? ".35" : "1";
  nextPage.innerHTML = currentMemory === memories.length - 1 ? '<span>FINAL LETTER</span> →' : '<span>NEXT</span> →';
}

function stopActiveVideos() {
  document.querySelectorAll(".memory-video").forEach(video => {
    video.pause();
    video.removeAttribute("src");
    video.load();
  });
}

function goNext() {
  stopActiveVideos();
  if (currentMemory < memories.length - 1) {
    currentMemory++;
    renderMemory();
    showToast(toastMessages[Math.floor(Math.random() * toastMessages.length)]);
  } else {
    showFinalLetter();
  }
}
function goPrevious() {
  if (currentMemory <= 0) return;
  stopActiveVideos();
  currentMemory--;
  renderMemory();
}
nextPage.addEventListener("click", goNext);
prevPage.addEventListener("click", goPrevious);

function showFinalLetter() {
  stopActiveVideos();
  const letterEl = document.getElementById("finalLetterText");
  letterEl.innerHTML = "";
  finalLetter.forEach((line, index) => {
    const span = document.createElement("span");
    span.className = "letter-line";
    span.textContent = line;
    span.style.animationDelay = `${0.45 + index * 1.05}s`;
    letterEl.appendChild(span);
  });
  showScene("finalPage");
}

function showToast(message) {
  clearTimeout(toastTimer);
  toastMessage.textContent = message;
  toast.classList.add("show");
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3600);
}

function openPhoto(src, alt) {
  lightboxImage.src = src;
  lightboxImage.alt = alt || "Memory photo";
  photoLightbox.classList.add("open");
  photoLightbox.setAttribute("aria-hidden", "false");
}
function closePhoto() {
  photoLightbox.classList.remove("open");
  photoLightbox.setAttribute("aria-hidden", "true");
  lightboxImage.src = "";
}
closeLightbox.addEventListener("click", closePhoto);
photoLightbox.addEventListener("click", event => {
  if (event.target === photoLightbox) closePhoto();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closePhoto();
});

// Simple swipe navigation on memory pages
let touchStartX = null;
memoryMount.addEventListener("touchstart", event => {
  touchStartX = event.changedTouches[0].clientX;
}, { passive: true });
memoryMount.addEventListener("touchend", event => {
  if (touchStartX === null) return;
  const delta = event.changedTouches[0].clientX - touchStartX;
  if (Math.abs(delta) > 70) delta < 0 ? goNext() : goPrevious();
  touchStartX = null;
}, { passive: true });

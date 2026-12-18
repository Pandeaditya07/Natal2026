/* ============================================
   MAIN CONTROLLER — STAGES 1 TO 5 + PERSONALIZATION + WISH FORM
   ============================================ */

document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }

  // --- PERSONALIZATION SYSTEM ---
  const params = new URLSearchParams(window.location.search);
  const rawId = params.get("to");
  const recipientId = rawId ? rawId.trim().toLowerCase() : "";

  const isKnownRecipient = Boolean(recipientId && recipients[recipientId]);
  const data = isKnownRecipient ? recipients[recipientId] : DEFAULT_RECIPIENT;

  document.title = isKnownRecipient
    ? `Christmas Greetings 2026 — For ${data.name}`
    : "Christmas Greetings 2026";

  const landingLabel = document.getElementById("landing-recipient-label");
  const recipientNameEl = document.getElementById("recipient-name");
  const salutationEl = document.getElementById("greeting-salutation");
  const messageEl = document.getElementById("greeting-message");
  const senderNameEl = document.getElementById("sender-name");

  if (landingLabel) {
    landingLabel.textContent = isKnownRecipient
      ? `Especially for ${data.name}`
      : "A Special Gift Awaits You";
  }
  if (recipientNameEl) recipientNameEl.textContent = data.name.toUpperCase();
  if (salutationEl) salutationEl.textContent = `${data.name},`;
  if (messageEl) messageEl.textContent = data.greeting;
  if (senderNameEl) senderNameEl.textContent = data.sender;

  // --- STAGE NAVIGATION ---
  const stages = {
    landing: document.getElementById("stage-landing"),
    gift: document.getElementById("stage-gift"),
    greeting: document.getElementById("stage-greeting"),
    final: document.getElementById("stage-final"),
  };

  const btnOpenGift = document.getElementById("btn-open-gift");
  const giftBox = document.getElementById("gift-box");
  const lightBurst = document.getElementById("light-burst");
  const btnMakeWish = document.getElementById("btn-make-wish");
  const wishForm = document.getElementById("wish-form");
  const wishInput = document.getElementById("wish-input");
  const finalWishBox = document.getElementById("final-wish-box");
  const finalWishText = document.getElementById("final-wish-text");
  const btnReplay = document.getElementById("btn-replay");

  function showStage(targetKey) {
    Object.values(stages).forEach((el) => el.classList.remove("active"));
    stages[targetKey].classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Stage 1 -> Stage 2 -> Stage 3
  btnOpenGift.addEventListener("click", () => {
    if (window.startChristmasMusic) window.startChristmasMusic();

    giftBox.classList.remove("opened");
    showStage("gift");

    setTimeout(() => {
      giftBox.classList.add("opened");
    }, 900);

    setTimeout(() => {
      lightBurst.classList.add("active");
    }, 1350);

    setTimeout(() => {
      showStage("greeting");
      lightBurst.classList.remove("active");
    }, 1900);
  });

  // Klik "MAKE A WISH ✨" -> Munculkan Form
  btnMakeWish.addEventListener("click", () => {
    btnMakeWish.classList.add("hidden");
    wishForm.classList.remove("hidden");
    wishInput.focus();
  });

  // Saat Form di-Enter / Submit -> Confetti + Pindah ke Final Screen dengan Wish
  wishForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const userWish = wishInput.value.trim();
    if (!userWish) return;

    if (window.triggerWishCelebration) window.triggerWishCelebration();

    finalWishText.textContent = `"${userWish}"`;
    finalWishBox.classList.remove("hidden");

    setTimeout(() => {
      showStage("final");
    }, 700);
  });

  // Replay: Reset form & wish agar kembali bersih
  btnReplay.addEventListener("click", () => {
    wishInput.value = "";
    wishForm.classList.add("hidden");
    btnMakeWish.classList.remove("hidden");
    finalWishBox.classList.add("hidden");
    finalWishText.textContent = "";
    showStage("landing");
  });
});

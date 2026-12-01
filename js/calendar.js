/**
 * Lógica del calendario: render, modal, regalos, bloqueo por fecha
 * Cada día se desbloquea a las 14:20 (2:20 p. m.) de ese día de diciembre.
 */

const Calendar = (() => {
  const openedKey = "adviento-opened-days";
  const UNLOCK_HOUR = 14;
  const UNLOCK_MINUTE = 20;

  function getOpenedDays() {
    try {
      return new Set(JSON.parse(localStorage.getItem(openedKey) || "[]"));
    } catch {
      return new Set();
    }
  }

  function markOpened(day) {
    const opened = getOpenedDays();
    opened.add(day);
    localStorage.setItem(openedKey, JSON.stringify([...opened]));
  }

  /** Año del Adviento: diciembre actual, o el anterior si estamos en enero. */
  function getAdventYear(now = new Date()) {
    return now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear();
  }

  function getUnlockDate(day, now = new Date()) {
    return new Date(getAdventYear(now), 11, day, UNLOCK_HOUR, UNLOCK_MINUTE, 0, 0);
  }

  function isDayUnlocked(day, now = new Date()) {
    return now.getTime() >= getUnlockDate(day, now).getTime();
  }

  function formatUnlockMessage(day, now = new Date()) {
    const unlock = getUnlockDate(day, now);
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const unlockDay = new Date(unlock.getFullYear(), unlock.getMonth(), unlock.getDate());

    if (today.getTime() === unlockDay.getTime()) {
      return `Este día se abre hoy a las 2:20 p. m.`;
    }

    const label = unlock.toLocaleDateString("es-CO", {
      day: "numeric",
      month: "long"
    });
    return `Se desbloquea el ${label} a las 2:20 p. m.`;
  }

  function render(container) {
    if (!container) return;
    const opened = getOpenedDays();
    const now = new Date();
    container.innerHTML = "";

    CALENDAR_CONTENT.forEach((entry) => {
      const meta = TYPE_META[entry.type] || TYPE_META.message;
      const unlocked = isDayUnlocked(entry.day, now);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "day-card";
      btn.dataset.day = entry.day;

      if (entry.type === "gift") btn.classList.add("day-card--gift");
      if (entry.type === "finale") btn.classList.add("day-card--finale");
      if (opened.has(entry.day) && unlocked) btn.classList.add("is-opened");

      if (!unlocked) {
        btn.classList.add("is-locked");
        btn.setAttribute(
          "aria-label",
          `Día ${entry.day} bloqueado. ${formatUnlockMessage(entry.day, now)}`
        );
        btn.innerHTML = `
          <span class="day-card__lock" aria-hidden="true">🔒</span>
          <span class="day-card__number">${entry.day}</span>
          <span class="day-card__type">Cerrado</span>
        `;
      } else {
        btn.setAttribute("aria-label", `Día ${entry.day}, ${meta.label}`);
        btn.innerHTML = `
          <span class="day-card__icon" aria-hidden="true">${meta.icon}</span>
          <span class="day-card__number">${entry.day}</span>
          <span class="day-card__type">${meta.label}</span>
        `;
      }

      btn.addEventListener("click", () => {
        if (!isDayUnlocked(entry.day)) {
          showLockedMessage(entry.day);
          return;
        }
        btn.classList.add("is-opening");
        setTimeout(() => btn.classList.remove("is-opening"), 360);
        openDay(entry, btn);
      });

      container.appendChild(btn);
    });
  }

  function showLockedMessage(day) {
    const modal = document.getElementById("modal");
    const body = document.getElementById("modalBody");
    body.innerHTML = `
      <div class="locked-note">
        <div class="locked-note__icon" aria-hidden="true">🔒</div>
        <p class="day-tag">Día ${day}</p>
        <h3 class="entry-title" id="modalTitle">Aún no es momento</h3>
        <p class="entry-text" style="text-align:center">
          Este pedacito de nuestra historia todavía está guardado.
          ${escapeHtml(formatUnlockMessage(day))}
        </p>
      </div>
    `;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function openDay(entry, cardEl) {
    if (!isDayUnlocked(entry.day)) {
      showLockedMessage(entry.day);
      return;
    }

    markOpened(entry.day);
    if (cardEl) {
      cardEl.classList.add("is-opened");
      cardEl.classList.remove("is-locked");
    }

    const modal = document.getElementById("modal");
    const body = document.getElementById("modalBody");
    body.innerHTML = buildContent(entry);
    modal.hidden = false;
    document.body.style.overflow = "hidden";

    bindGiftInteractions(body, entry);
    spawnHearts(body);
  }

  function closeModal() {
    const modal = document.getElementById("modal");
    modal.hidden = true;
    document.getElementById("modalBody").innerHTML = "";
    document.body.style.overflow = "";
  }

  function buildContent(entry) {
    const meta = TYPE_META[entry.type] || TYPE_META.message;

    if (entry.type === "photo") {
      return `
        <p class="day-tag">Día ${entry.day} · ${meta.label}</p>
        <h3 class="entry-title" id="modalTitle">${escapeHtml(entry.title)}</h3>
        <figure class="polaroid">
          <img src="${entry.image}" alt="${escapeHtml(entry.title)}" loading="lazy" />
          <figcaption class="polaroid__caption">${escapeHtml(entry.title)}</figcaption>
        </figure>
        <div class="paper-card">
          <p class="entry-text">${escapeHtml(entry.content)}</p>
        </div>
      `;
    }

    if (entry.type === "poem" || entry.type === "message") {
      return `
        <p class="day-tag">Día ${entry.day} · ${meta.label}</p>
        <h3 class="entry-title" id="modalTitle">${escapeHtml(entry.title)}</h3>
        <div class="paper-card">
          <p class="entry-text ${entry.type === "poem" ? "entry-text--poem" : ""}">${escapeHtml(entry.content)}</p>
        </div>
      `;
    }

    if (entry.type === "gift") {
      const interactive =
        entry.variant === "candle"
          ? `
          <div class="candle" id="giftBox" role="button" tabindex="0" aria-label="Prender la vela">
            <div class="candle__glow"></div>
            <div class="candle__flame">
              <span class="candle__flame-inner"></span>
            </div>
            <div class="candle__wick"></div>
            <div class="candle__body">
              <span class="candle__heart" aria-hidden="true">♥</span>
            </div>
            <div class="candle__holder"></div>
          </div>`
          : `
          <div class="gift-box" id="giftBox" role="button" tabindex="0" aria-label="Abrir regalo">
            <div class="gift-box__lid"></div>
            <div class="gift-box__bow"></div>
            <div class="gift-box__ribbon-v"></div>
            <div class="gift-box__ribbon-h"></div>
            <div class="gift-box__body"></div>
          </div>`;

      return `
        <div class="gift-stage">
          <p class="gift-hint">${escapeHtml(entry.giftLabel || "Toca el regalo")}</p>
          ${interactive}
          <div class="gift-reveal" id="giftReveal">
            <p class="day-tag">Día ${entry.day} · Regalo</p>
            <h3 class="entry-title" id="modalTitle">${escapeHtml(entry.title)}</h3>
            <p class="entry-text">${escapeHtml(entry.content)}</p>
          </div>
        </div>
      `;
    }

    if (entry.type === "finale") {
      const parts = entry.content.split("Esto no termina aquí");
      const letter = parts[0].trim();
      const closing = parts[1]
        ? `Esto no termina aquí${parts[1]}`
        : "Esto no termina aquí... Es apenas nuestro primer diciembre de muchos. ❤️";

      return `
        <div class="finale">
          <div class="finale__sparkles" aria-hidden="true">✦ · ✧ · ♥ · ✧ · ✦</div>
          <div class="gift-stage">
            <p class="gift-hint">${escapeHtml(entry.giftLabel || "Ábreme")}</p>
            <div class="gift-box" id="giftBox" role="button" tabindex="0" aria-label="Abrir carta final">
              <div class="gift-box__lid"></div>
              <div class="gift-box__bow"></div>
              <div class="gift-box__ribbon-v"></div>
              <div class="gift-box__ribbon-h"></div>
              <div class="gift-box__body"></div>
            </div>
          </div>
          <div class="gift-reveal" id="giftReveal">
            <p class="day-tag">Día ${entry.day} · Carta final</p>
            <h3 class="entry-title" id="modalTitle">${escapeHtml(entry.title)}</h3>
            <figure class="polaroid">
              <img src="${entry.image}" alt="Nosotros" loading="lazy" />
              <figcaption class="polaroid__caption">Nosotros, en lo cotidiano</figcaption>
            </figure>
            <div class="finale__letter paper-card">
              <p class="entry-text">${escapeHtml(letter)}</p>
              <p class="finale__closing">${escapeHtml(closing)}</p>
            </div>
          </div>
        </div>
      `;
    }

    return "";
  }

  function bindGiftInteractions(root, entry) {
    if (entry.type !== "gift" && entry.type !== "finale") return;

    const box = root.querySelector("#giftBox");
    const reveal = root.querySelector("#giftReveal");
    if (!box || !reveal) return;

    const openGift = () => {
      if (box.classList.contains("is-open") || box.classList.contains("is-lit")) return;
      box.classList.add(entry.variant === "candle" ? "is-lit" : "is-open");
      reveal.classList.add("is-visible");
      spawnHearts(root, 8);
    };

    box.addEventListener("click", openGift);
    box.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openGift();
      }
    });
  }

  function spawnHearts(root, count = 4) {
    const dialog = root.closest(".modal__dialog") || root;
    for (let i = 0; i < count; i++) {
      const heart = document.createElement("span");
      heart.className = "heart-float";
      heart.textContent = "♥";
      heart.style.left = `${15 + Math.random() * 70}%`;
      heart.style.bottom = `${10 + Math.random() * 20}%`;
      heart.style.animationDelay = `${Math.random() * 0.6}s`;
      dialog.appendChild(heart);
      setTimeout(() => heart.remove(), 3600);
    }
  }

  function escapeHtml(str = "") {
    return String(str)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;");
  }

  return { render, openDay, closeModal, isDayUnlocked, getUnlockDate };
})();

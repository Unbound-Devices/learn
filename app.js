// Put your MP4 files in the "videos" folder beside this file.
// Example: videos/support.mp4
const videos = [
  {
    id: "Intro",
    title: "Meet your Unbound Device",
    category: "Getting started",
    duration: "2:24",
    summary: "The basics of using your device",
    description: [
      "New to your device? This guide walks through the basics, from using quick settings to navigating the Android system as well as a quick overview of Settings.",
      "Take a moment to follow along at your own pace. You can pause or replay any part of the video whenever you need."
    ],
    videoUrl: "videos/intro.mp4",
    symbol: "01",
    thumb: "#17345c",
    links: [
      { label: "Getting started guide", url: "https://unbounddevices.ca/learn" },
      { label: "Email support", url: "mailto:unbounddevices@duck.com" }
    ]
  },
  {
    id: "apps",
    title: "Included Apps",
    category: "Getting started",
    duration: "12:01",
    summary: "Learn about the apps on your Unbound Device",
    description: [
      "This guide shows all the included apps on your phone",
      "Jitsi Meet Address: https://meet.systemli.org/"
    ],
    videoUrl: "videos/apps.mp4",
    symbol: "02",
    thumb: "#24365c",
    links: [{ label: "Chat on SimpleX", url: "https://smp18.simplex.im/a#TWNyU8egV7J6OY6qw7JppBQLDJ8WrE1M6-O26ZynOtY" }]
  },
  {
    id: "messages",
    title: "Transfer Message History",
    category: "Setup",
    duration: "4:39",
    summary: "Learn how to transfer messages, contacts, and call logs from you old phone.",
    description: [
      "Move contacts and message history from your old phone to your new one.",
      "If on iPhone, turn off FaceTime and iMessage in Settings before switching SIM cards, or use the link below."
    ],
    videoUrl: "videos/messages.mp4",
    symbol: "03",
    thumb: "#183f55",
    links: [{ label: "Deregister iMessage", url: "https://selfsolve.apple.com/deregister-imessage/?locale=en_CA" }]
  },
  {
    id: "Banking",
    title: "Banking Apps",
    category: "Getting started",
    duration: "2:06",
    summary: "How to use banking apps that don't like to work",
    description: [
      "Some banking apps (or any app) refuse to work without special settings.",
      "Learn what settings to allow in this video, and view the Banking App Compatibility Guide below."
    ],
    videoUrl: "videos/banking.mp4",
    symbol: "04",
    thumb: "#383052",
    links: [{ label: "Banking App Compatibility", url: "https://privsec.dev/posts/android/banking-applications-compatibility-with-grapheneos/" }]
  },
];

const grid = document.querySelector("#video-grid");
const searchInput = document.querySelector("#search-input");
const noResults = document.querySelector("#no-results");
let activeFilter = "All";

function makeThumb(video, compact = false) {
  return `
    <div class="${compact ? "related-thumb" : "video-thumb"}"
         style="--thumb:${video.thumb}">
      <span class="thumb-symbol">${video.symbol}</span>
      ${compact ? "" : `
        <span class="thumb-play" aria-hidden="true">▶</span>
        <span class="duration-pill">${video.duration}</span>
      `}
    </div>`;
}

function renderGrid() {
  if (!grid) return;

  const query = searchInput?.value.trim().toLowerCase() || "";

  const filtered = videos.filter(video => {
    const matchesCategory =
      activeFilter === "All" || video.category === activeFilter;

    const searchableText =
      `${video.title} ${video.category} ${video.summary}`.toLowerCase();

    return matchesCategory && searchableText.includes(query);
  });

  grid.innerHTML = filtered.map(video => `
    <a class="video-card" href="watch.html?id=${encodeURIComponent(video.id)}">
      ${makeThumb(video)}
      <div class="video-meta">
        <span class="creator-mark">U</span>
        <div class="video-text">
          <h3>${video.title}</h3>
          <p><span class="video-category">${video.category}</span> · Unbound Devices</p>
        </div>
      </div>
    </a>
  `).join("");

  if (noResults) noResults.hidden = filtered.length > 0;
}

function renderWatchPage() {
  const titleElement = document.querySelector("#watch-title");
  if (!titleElement) return;

  const requestedId = new URLSearchParams(location.search).get("id");
  const video = videos.find(item => item.id === requestedId) || videos[0];

  document.title = `${video.title} | Unbound Devices Learn`;
  titleElement.textContent = video.title;
  document.querySelector("#watch-category").textContent =
    video.category.toUpperCase();
  document.querySelector("#watch-duration").textContent = video.duration;
  document.querySelector("#watch-summary").textContent = video.summary;

  document.querySelector("#watch-description").innerHTML =
    video.description.map(paragraph => `<p>${paragraph}</p>`).join("");

  document.querySelector("#watch-links").innerHTML = video.links.map(link => `
    <a class="resource-link"
       href="${link.url}"
       target="_blank"
       rel="noopener noreferrer">
      <span>${link.label}</span>
      <span aria-hidden="true">↗</span>
    </a>
  `).join("");

  const player = document.querySelector("#player-frame");

  if (video.videoUrl) {
    player.innerHTML = `
      <video controls playsinline preload="metadata">
        <source src="${video.videoUrl}" type="video/mp4">
        Sorry, your browser can’t play this video.
      </video>`;
  }

  const related = videos.filter(item => item.id !== video.id).slice(0, 4);
  document.querySelector("#related-list").innerHTML = related.map(item => `
    <a class="related-card" href="watch.html?id=${encodeURIComponent(item.id)}">
      ${makeThumb(item, true)}
      <div>
        <h3>${item.title}</h3>
        <p>${item.duration} · ${item.category}</p>
      </div>
    </a>
  `).join("");
}

document.querySelectorAll(".filter-chip").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter-chip.selected")?.classList.remove("selected");
    button.classList.add("selected");
    activeFilter = button.dataset.filter;
    renderGrid();
  });
});

searchInput?.addEventListener("input", renderGrid);

document.addEventListener("keydown", event => {
  const isTyping = ["INPUT", "TEXTAREA"].includes(
    document.activeElement?.tagName
  );

  if (event.key === "/" && !isTyping) {
    event.preventDefault();
    searchInput?.focus();
  }
});

document.querySelectorAll("#year").forEach(element => {
  element.textContent = new Date().getFullYear();
});

renderGrid();
renderWatchPage();

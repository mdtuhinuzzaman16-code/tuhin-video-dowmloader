const form = document.getElementById("videoForm");
const input = document.getElementById("videoUrl");
const message = document.getElementById("message");
const result = document.getElementById("result");
const preview = document.getElementById("preview");
const openFacebook = document.getElementById("openFacebook");

function isFacebookUrl(value) {
  try {
    const url = new URL(value);
    const host = url.hostname.toLowerCase().replace(/^www\./, "");
    return ["facebook.com", "m.facebook.com", "web.facebook.com", "fb.watch"].includes(host);
  } catch {
    return false;
  }
}

document.getElementById("pasteBtn").addEventListener("click", async () => {
  try {
    input.value = await navigator.clipboard.readText();
    message.textContent = "লিংক পেস্ট হয়েছে। এবার যাচাই করুন।";
  } catch {
    message.textContent = "Clipboard permission পাওয়া যায়নি। ইনপুট বক্সে চেপে ধরে Paste করুন।";
  }
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = input.value.trim();

  if (!value) {
    message.textContent = "প্রথমে একটি Facebook ভিডিও লিংক দিন।";
    result.classList.add("hidden");
    return;
  }
  if (!isFacebookUrl(value)) {
    message.textContent = "এটি Facebook বা fb.watch-এর বৈধ URL বলে মনে হচ্ছে না।";
    result.classList.add("hidden");
    return;
  }

  const encoded = encodeURIComponent(value);
  const embedUrl = `https://www.facebook.com/plugins/video.php?href=${encoded}&show_text=false&width=500`;
  preview.innerHTML = "";
  const iframe = document.createElement("iframe");
  iframe.src = embedUrl;
  iframe.title = "Facebook video preview";
  iframe.allow = "autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share";
  iframe.allowFullscreen = true;
  iframe.loading = "lazy";
  preview.appendChild(iframe);

  openFacebook.href = value;
  result.classList.remove("hidden");
  message.textContent = "URL-এর ডোমেইন যাচাই হয়েছে। প্রিভিউ দেখাতে Facebook-এর অনুমতি ও এমবেড সেটিংস প্রয়োজন হতে পারে।";
  result.scrollIntoView({ behavior: "smooth", block: "start" });
});

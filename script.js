const countdownTarget = Date.UTC(2026, 11, 20, 9, 5);
const countdownParts = {
  days: document.querySelector("#countdown-days"),
  hours: document.querySelector("#countdown-hours"),
  minutes: document.querySelector("#countdown-minutes"),
  seconds: document.querySelector("#countdown-seconds"),
};

function updateCountdown() {
  const remaining = Math.max(0, countdownTarget - Date.now());
  const seconds = Math.floor(remaining / 1000);
  countdownParts.days.textContent = String(Math.floor(seconds / 86400)).padStart(3, "0");
  countdownParts.hours.textContent = String(Math.floor((seconds % 86400) / 3600)).padStart(2, "0");
  countdownParts.minutes.textContent = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
  countdownParts.seconds.textContent = String(seconds % 60).padStart(2, "0");
}

updateCountdown();
window.setInterval(updateCountdown, 1000);

const openingScreen = document.querySelector("#opening-screen");
const openInvitationButton = document.querySelector("#open-invitation");
const invitationNote = document.querySelector("#invitation-note");
const continueInvitationButton = document.querySelector("#continue-invitation");
const invitationContent = document.querySelector("#invitation-content");

openInvitationButton.addEventListener("click", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  openInvitationButton.disabled = true;
  openingScreen.classList.add("is-opening");
  openingScreen.setAttribute("aria-busy", "true");
  document.querySelector("#opening-hint").textContent = "Unsealing a little joy for you...";

  window.setTimeout(() => {
    openingScreen.hidden = true;
    invitationNote.hidden = false;
    const noteHeading = document.querySelector("#note-title");
    noteHeading.focus({ preventScroll: true });
    invitationNote.scrollIntoView({
      behavior: "instant",
      block: "start",
    });
  }, prefersReducedMotion ? 0 : 2600);
});

continueInvitationButton.addEventListener("click", () => {
  invitationNote.hidden = true;
  invitationContent.hidden = false;
  document.body.classList.add("invitation-open");
  const namesHeading = document.querySelector("#revealed-names");
  namesHeading.focus({ preventScroll: true });
  document.querySelector("#names-reveal").scrollIntoView({
    behavior: "instant",
    block: "start",
  });
});

const photoSlides = [...document.querySelectorAll(".photo-slide")];
const photoCounter = document.querySelector("#photo-counter");
const previousPhotoButton = document.querySelector("#previous-photo");
const nextPhotoButton = document.querySelector("#next-photo");
let currentPhotoIndex = 0;

function showPhoto(index) {
  currentPhotoIndex = index;
  photoSlides.forEach((slide, slideIndex) => {
    slide.hidden = slideIndex !== currentPhotoIndex;
  });
  photoCounter.textContent = `Photo ${currentPhotoIndex + 1} of ${photoSlides.length}`;
  previousPhotoButton.disabled = currentPhotoIndex === 0;
  nextPhotoButton.disabled = currentPhotoIndex === photoSlides.length - 1;
}

previousPhotoButton.addEventListener("click", () => {
  if (currentPhotoIndex > 0) {
    showPhoto(currentPhotoIndex - 1);
  }
});

nextPhotoButton.addEventListener("click", () => {
  if (currentPhotoIndex < photoSlides.length - 1) {
    showPhoto(currentPhotoIndex + 1);
  }
});

document.querySelector("#calendar-button").addEventListener("click", () => {
  const calendar = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Shubham and Pratiksha//Wedding Invitation//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    "UID:haldi-shubham-pratiksha-20261219@wedding-invitation",
    "DTSTAMP:20261128T000000Z",
    "DTSTART:20261219T123000Z",
    "SUMMARY:Haldi - Shubham and Pratiksha",
    "LOCATION:At home",
    "END:VEVENT",
    "BEGIN:VEVENT",
    "UID:wedding-shubham-pratiksha-20261220@wedding-invitation",
    "DTSTAMP:20261128T000000Z",
    "DTSTART:20261220T090500Z",
    "SUMMARY:Wedding - Shubham and Pratiksha",
    "LOCATION:Sankalp Garden Mangal Karyalaya, Pune",
    "URL:https://maps.app.goo.gl/CM8Jx7gFPAzWLVDv7?g_st=ac",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
  const file = new Blob([calendar], { type: "text/calendar;charset=utf-8" });
  const downloadUrl = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = downloadUrl;
  link.download = "shubham-pratiksha-wedding.ics";
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
});

document.querySelector("#share-button").addEventListener("click", async () => {
  const status = document.querySelector("#share-status");
  const shareUrl = new URL(window.location.href);
  shareUrl.searchParams.set("share", "1");
  const shareData = {
    title: "Shubham & Pratiksha — Wedding Invitation",
    text: "We would love for you to celebrate with us. Open the invitation for all the details.",
    url: shareUrl.href,
  };

  if (navigator.share) {
    try {
      await navigator.share(shareData);
      status.textContent = "Thank you for sharing our invitation.";
    } catch (error) {
      if (error.name !== "AbortError") {
        status.textContent = "Sharing isn’t available right now. You can copy the link from your browser.";
      }
    }
    return;
  }

  try {
    await navigator.clipboard.writeText(shareUrl.href);
    status.textContent = "Invitation link copied. Share it with your loved ones.";
  } catch {
    status.textContent = "Copy the invitation link from your browser’s address bar to share it.";
  }
});

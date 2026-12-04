import { applicationMessage } from "/supabase/functions/totz-grown-gtd/message.js";

const endpoint = "https://yymwpnztjlyfxongwmsw.supabase.co/functions/v1/totz-grown-gtd";
const form = document.querySelector("#gtd-form");
const status = document.querySelector("#status");
const button = document.querySelector("#submit");
const fields = document.querySelector("#application-fields");
const pending = document.querySelector("#post-pending");
const socialSteps = document.querySelector("#social-steps");
const gate = document.querySelector("#gate-status");
const steps = [
  { link: document.querySelector('[data-post-link="like"]'), confirmation: document.querySelector("#liked") },
  { link: document.querySelector('[data-post-link="repost"]'), confirmation: document.querySelector("#reposted") },
];
// Set to the official Free Mint GTD post after it is published.
const officialPost = "https://x.com/WeAreTOTZ/status/2128904405260910844";
const postPublished = /^https:\/\/x\.com\/WeAreTOTZ\/status\/\d+$/i.test(officialPost);
const requirementsConfirmed = () => postPublished &&
  steps.every(({ confirmation }) => !confirmation.disabled && confirmation.checked);

function syncGate() {
  const unlocked = requirementsConfirmed();
  fields.hidden = !unlocked;
  fields.disabled = !unlocked;
  gate.textContent = unlocked ? "Both steps confirmed. You can now apply." : "Confirm both steps to unlock the form.";
}

if (postPublished) {
  for (const { link, confirmation } of steps) {
    link.href = officialPost;
    confirmation.checked = false;
    link.addEventListener("click", () => { confirmation.disabled = false; });
    confirmation.addEventListener("change", syncGate);
  }
  pending.hidden = true;
  socialSteps.hidden = false;
  gate.hidden = false;
  syncGate();
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (button.disabled || !requirementsConfirmed() || !form.reportValidity()) return;
  const provider = window.ethereum;
  if (!provider?.request) {
    status.textContent = "Open this page in your wallet browser or use a browser with an EVM wallet extension.";
    return;
  }
  const handle = form.elements.handle.value.toLowerCase().replace(/^@/, "");
  button.disabled = true;
  try {
    status.textContent = "Connect the wallet you want to use.";
    const [account] = await provider.request({ method: "eth_requestAccounts" });
    const wallet = account?.toLowerCase();
    if (!/^0x[0-9a-f]{40}$/.test(wallet)) throw new Error("Connect an EVM wallet to continue.");
    const expiresAt = Math.floor(Date.now() / 1000) + 300;
    const message = applicationMessage({ wallet, handle, expiresAt });
    const encoded = "0x" + Array.from(new TextEncoder().encode(message), b => b.toString(16).padStart(2, "0")).join("");
    status.textContent = "Confirm the application message in your wallet.";
    const signature = await provider.request({ method: "personal_sign", params: [encoded, wallet] });
    status.textContent = "Submitting your application.";
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ wallet, handle, expiresAt, signature }),
      signal: AbortSignal.timeout(15000),
    });
    const result = await response.json();
    if (!response.ok || result.received !== true) {
      throw new Error(response.status === 400
        ? "The wallet verification expired or couldn't be validated. Please sign again."
        : "We couldn't confirm receipt. Please try again.");
    }
    form.elements.handle.disabled = true;
    button.textContent = "Application received";
    status.textContent = "Your wallet's application is on file for review.";
  } catch (error) {
    button.disabled = false;
    status.textContent = error?.code === 4001 ? "Signature cancelled. You can try again when ready."
      : error?.name === "TimeoutError" ? "We couldn't confirm receipt. Please try again."
      : error instanceof Error ? error.message : "Couldn't submit the application. Please try again.";
  }
});

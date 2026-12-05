const API = 'https://yymwpnztjlyfxongwmsw.supabase.co/functions/v1/totz-ghost-quest';
const CID = 'QmSuozQEVRcxNSwn7huCb8sZMhqhedENfMNRsYwEVBZm1K';
const gateways = ['https://ipfs.io/ipfs', 'https://dweb.link/ipfs', 'https://gateway.pinata.cloud/ipfs'];
const $ = (id) => document.getElementById(id);
const puzzle = $('ghost-puzzle');
const claim = $('ghost-claim');
const canvas = $('profile-picture');
const claimButton = $('claim-button');
const restoreButton = $('restore-button');
const download = $('download-picture');
const retry = $('retry-picture');
let solved = false;
let badge = null;
let renderRevision = 0;

function status(id, message, tone = '') {
  const output = $(id);
  output.textContent = message;
  output.dataset.tone = tone;
}

puzzle.addEventListener('submit', (event) => {
  event.preventDefault();
  if (new FormData(puzzle).get('answer') !== 'moon') {
    status('puzzle-status', 'Look above Ghost’s hood and try again.', 'error');
    return;
  }
  solved = true;
  status('puzzle-status', 'You solved it. The full moon lights Ghost’s path.', 'success');
  claim.hidden = false;
  $('reward-title').focus();
});

async function questApi(input) {
  const response = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
    signal: AbortSignal.timeout(28000),
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error ?? 'Ghost Quest is temporarily unavailable.');
  return data;
}

async function requestBadge(action, tokenId) {
  if (claimButton.disabled) return;
  const walletProvider = window.ethereum;
  if (!walletProvider?.request) {
    status('claim-status', 'Open this page in your wallet’s browser or use a desktop wallet extension.', 'error');
    return;
  }
  claimButton.disabled = restoreButton.disabled = true;
  try {
    status('claim-status', 'Connect the wallet you want to use.');
    const [account] = await walletProvider.request({ method: 'eth_requestAccounts' });
    if (!account) throw new Error('Connect a wallet to continue.');
    const wallet = account.toLowerCase();
    const intent = action === 'claim' ? { action, wallet, tokenId, answer: 'moon' } : { action, wallet };
    const { nonce, issued, ticket, message } = await questApi({ ...intent, step: 'challenge' });
    if (typeof message !== 'string' || !message.startsWith(`${location.host} wants you to sign in with your Ethereum account:\n`) || !message.includes(`\nURI: ${location.origin}/forge/ghost\n`)) {
      throw new Error('The wallet message could not be verified. Try again.');
    }
    const encoded = '0x' + Array.from(new TextEncoder().encode(message), (byte) => byte.toString(16).padStart(2, '0')).join('');
    status('claim-status', 'Sign the verification message in your wallet.');
    const signature = await walletProvider.request({ method: 'personal_sign', params: [encoded, wallet] });
    status('claim-status', action === 'claim' ? 'Checking Genesis ownership and saving your badge…' : 'Finding your saved badge…');
    const result = await questApi({ ...intent, step: 'complete', nonce, issued, ticket, signature });
    badge = result.badge;
    const earned = new Date(badge.earned_at);
    $('badge-details').textContent = `TOTZ Genesis #${badge.token_id} · Earned ${new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' }).format(earned)}`;
    $('ghost-clue').hidden = true;
    document.querySelector('.clue-link').hidden = true;
    $('ghost-badge').hidden = false;
    status('claim-status', 'Your Ghost Quest badge is saved.', 'success');
    await buildPicture();
  } catch (error) {
    const message = error?.code === 4001 ? 'Signature cancelled. You can try again.' :
      error?.name === 'TimeoutError' ? 'The request timed out. Try again to continue.' : error.message;
    status('claim-status', message || 'Could not verify the wallet. Try again.', 'error');
  } finally {
    claimButton.disabled = restoreButton.disabled = false;
  }
}

claim.addEventListener('submit', (event) => {
  event.preventDefault();
  if (solved) requestBadge('claim', $('genesis-number').valueAsNumber);
});
restoreButton.addEventListener('click', () => requestBadge('restore'));

async function loadArtwork(url) {
  const image = new Image();
  image.crossOrigin = 'anonymous';
  const timer = setTimeout(() => image.removeAttribute('src'), 5200);
  try {
    image.src = url;
    await image.decode();
    return image;
  } finally {
    clearTimeout(timer);
  }
}

async function renderGenesis(tokenId) {
  for (const gateway of gateways) {
    try { return await loadArtwork(`${gateway}/${CID}/${tokenId}`); } catch { /* try the next gateway */ }
  }
  throw new Error('Genesis artwork is unavailable');
}

function drawCover(ctx, image, x, y, size) {
  const width = image.naturalWidth || image.width;
  const height = image.naturalHeight || image.height;
  const side = Math.min(width, height);
  ctx.drawImage(image, (width - side) / 2, (height - side) / 2, side, side, x, y, size, size);
}

async function buildPicture() {
  if (!badge) return;
  const revision = ++renderRevision;
  canvas.hidden = download.hidden = retry.hidden = true;
  status('image-status', 'Loading your TOTZ art…');
  try {
    const ghost = $('ghost-clue').querySelector('img');
    await ghost.decode();
    const genesis = await renderGenesis(badge.token_id);
    if (revision !== renderRevision) return;
    const ctx = canvas.getContext('2d');
    drawCover(ctx, ghost, 0, 0, 1080);
    ctx.fillStyle = '#0b101b99';
    ctx.fillRect(0, 0, 1080, 1080);
    ctx.strokeStyle = '#b1fa01';
    ctx.lineWidth = 14;
    ctx.strokeRect(18, 18, 1044, 1044);
    ctx.save();
    ctx.beginPath();
    ctx.arc(540, 505, 325, 0, Math.PI * 2);
    ctx.clip();
    drawCover(ctx, genesis, 215, 180, 650);
    ctx.restore();
    ctx.lineWidth = 16;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#b1fa01';
    ctx.font = '900 61px system-ui';
    ctx.fillText('GHOST QUEST', 540, 118);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 56px system-ui';
    ctx.fillText(`TOTZ GENESIS #${badge.token_id}`, 540, 949);
    canvas.hidden = download.hidden = false;
    status('image-status', '');
  } catch {
    if (revision !== renderRevision) return;
    status('image-status', 'Your badge is saved. The artwork could not load right now.', 'error');
    retry.hidden = false;
  }
}

retry.addEventListener('click', buildPicture);
download.addEventListener('click', () => {
  const tokenId = badge?.token_id;
  if (!tokenId || canvas.hidden) return;
  canvas.toBlob((blob) => {
    if (!blob) {
      status('image-status', 'The image could not be exported. Try again.', 'error');
      return;
    }
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `TOTZ-Genesis-${tokenId}-Ghost.png`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }, 'image/png');
});

export function applicationMessage({ wallet, handle, expiresAt }) {
  return [
    "WeAreTOTZ.xyz: TOTZ: GROWN community Free Mint application",
    "This signature verifies ownership and submits an application for review.",
    `Wallet: ${wallet}`,
    `X username: @${handle}`,
    `Expires: ${new Date(expiresAt * 1000).toISOString()}`,
  ].join("\n");
}

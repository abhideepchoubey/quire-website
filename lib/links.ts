const REPO = "https://github.com/abhideepchoubey/quire-website";
const LATEST = `${REPO}/releases/latest/download`;

export const links = {
  issues: `${REPO}/issues`,
  releases: `${REPO}/releases`,
  mac: `${LATEST}/Quire.dmg`,
  windows: `${LATEST}/Quire-Setup.exe`,
  windowsZip: `${LATEST}/quire-windows-x64.zip`,
  deb: `${LATEST}/quire-linux-amd64.deb`,
  debArm: `${LATEST}/quire-linux-arm64.deb`,
  rpm: `${LATEST}/quire-linux-amd64.rpm`,
  rpmArm: `${LATEST}/quire-linux-arm64.rpm`,
};

export const commands = {
  shell: `curl -fsSL ${LATEST}/install.sh | sh`,
  powershell: `irm ${LATEST}/install.ps1 | iex`,
};

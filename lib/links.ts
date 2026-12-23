const REPO = "https://github.com/abhideepchoubey/quire-website";
const LATEST = `${REPO}/releases/latest/download`;

export const links = {
  issues: `${REPO}/issues`,
  releases: `${REPO}/releases`,
  mac: `${LATEST}/Quire.dmg`,
  windows: `${LATEST}/Quire-Setup.exe`,
  windowsZip: `${LATEST}/quire-windows-x64.zip`,
  linux: `${LATEST}/quire-linux-amd64.tar.gz`,
  linuxArm: `${LATEST}/quire-linux-arm64.tar.gz`,
};

export const commands = {
  shell: `curl -fsSL ${LATEST}/install.sh | sh`,
  powershell: `irm ${LATEST}/install.ps1 | iex`,
};

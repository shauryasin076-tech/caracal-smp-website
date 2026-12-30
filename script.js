const SERVER_IP = "caracalsmp.shockbyte.me";

async function copyServerIp(button) {
  try {
    await navigator.clipboard.writeText(SERVER_IP);
  } catch (error) {
    const temporaryInput = document.createElement("textarea");
    temporaryInput.value = SERVER_IP;
    document.body.appendChild(temporaryInput);
    temporaryInput.select();
    document.execCommand("copy");
    temporaryInput.remove();
  }

  const toast = document.getElementById("toast");
  toast.classList.add("show");
  const label = button.querySelector("span:last-child");
  const oldLabel = label ? label.textContent : button.textContent;
  if (label) label.textContent = "Copied!";
  else button.textContent = "Copied!";
  window.setTimeout(() => {
    toast.classList.remove("show");
    if (label) label.textContent = oldLabel;
    else button.textContent = oldLabel;
  }, 1800);
}

document.getElementById("copyIp").addEventListener("click", function () {
  copyServerIp(this);
});
document.getElementById("copyIpBottom").addEventListener("click", function () {
  copyServerIp(this);
});

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

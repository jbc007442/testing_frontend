export const message = (() => {
  let container;

  const createContainer = () => {
    if (!container) {
      container = document.createElement("div");
      container.style.position = "fixed";
      container.style.top = "20px";
      container.style.right = "20px";
      container.style.zIndex = 9999;
      container.style.display = "flex";
      container.style.flexDirection = "column";
      container.style.gap = "10px";
      document.body.appendChild(container);
    }
  };

  const getIconSVG = (type) => {
    switch (type) {
      case "success":
        return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" style="width: 24px; height: 24px; color: #fff;">
          <path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>`;
      case "error":
        return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" style="width: 24px; height: 24px; color: #fff;">
          <path stroke-linecap="round" stroke-linejoin="round" d="M10.29 3.86L1.82 17.21A2 2 0 003.54 20h16.92a2 2 0 001.72-2.79L13.71 3.86a2 2 0 00-3.42 0z" />
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v4m0 4h.01" />
        </svg>`;
      case "info":
        return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" style="width: 24px; height: 24px; color: #fff;">
          <path stroke-linecap="round" stroke-linejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>`;
      case "warn":
        return `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" style="width: 24px; height: 24px; color: #fff;">
          <path stroke-linecap="round" stroke-linejoin="round" d="M10.29 3.86L1.82 17.21A2 2 0 003.54 20h16.92a2 2 0 001.72-2.79L13.71 3.86a2 2 0 00-3.42 0z" />
          <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v4m0 4h.01" />
        </svg>`;
      default:
        return "";
    }
  };

  const showMessage = (type, content, duration = 3000) => {
    createContainer();

    // Create the message element
    const messageEl = document.createElement("div");
    messageEl.className = `custom-toast ${type}`;
    messageEl.style.display = "flex";
    messageEl.style.alignItems = "center";
    messageEl.style.justifyContent = "space-between";
    messageEl.style.marginBottom = "10px";
    messageEl.style.padding = "16px 20px";
    messageEl.style.borderRadius = "10px";
    messageEl.style.color = "#fff";
    messageEl.style.fontSize = "16px";
    messageEl.style.fontWeight = "500";
    messageEl.style.boxShadow = "0 4px 15px rgba(0, 0, 0, 0.2)";
    messageEl.style.position = "relative";
    messageEl.style.overflow = "hidden";
    messageEl.style.backgroundImage = `linear-gradient(to right, ${
      type === "success"
        ? "#56ab2f, #a8e063"
        : type === "error"
        ? "#cb2d3e, #ef473a"
        : type === "info"
        ? "#2193b0, #6dd5ed"
        : "#f7971e, #ffd200"
    })`;

    // Add Icon
    const iconWrapper = document.createElement("div");
    iconWrapper.style.marginRight = "12px";
    iconWrapper.innerHTML = getIconSVG(type);

    // Add Content
    const textContent = document.createElement("div");
    textContent.innerText = content;

    // Add Timer Bar
    const timerBar = document.createElement("div");
    timerBar.style.position = "absolute";
    timerBar.style.bottom = "0";
    timerBar.style.left = "0";
    timerBar.style.height = "4px";
    timerBar.style.width = "100%";
    timerBar.style.backgroundColor = "rgba(255, 255, 255, 0.5)";
    timerBar.style.transition = `width ${duration}ms linear`;

    setTimeout(() => {
      timerBar.style.width = "0";
    }, 0);

    // Append elements to message
    messageEl.appendChild(iconWrapper);
    messageEl.appendChild(textContent);
    messageEl.appendChild(timerBar);

    // Append to container
    container.appendChild(messageEl);

    // Remove message after duration
    setTimeout(() => {
      messageEl.style.opacity = "0";
      messageEl.style.transform = "translateX(100%)";
      setTimeout(() => {
        container.removeChild(messageEl);
        if (container.childElementCount === 0) {
          document.body.removeChild(container);
          container = null;
        }
      }, 300);
    }, duration);
  };

  return {
    success: (content, duration) => showMessage("success", content, duration),
    error: (content, duration) => showMessage("error", content, duration),
    info: (content, duration) => showMessage("info", content, duration),
    warn: (content, duration) => showMessage("warn", content, duration),
  };
})();

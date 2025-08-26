// 获取国际化消息
function getMessage(key) {
  return chrome.i18n.getMessage(key) || key;
}

// 更新页面文本
function updatePageText() {
  // 更新标题和描述
  document.title = getCurrentMessage("appName");
  document.getElementById("appTitle").textContent =
    getCurrentMessage("appName");
  document.getElementById("mainDescription").textContent = getCurrentMessage(
    "hideCurrentPageImages"
  );

  // 更新语言选择器
  document.getElementById("languageLabel").textContent =
    getCurrentMessage("language");
  document.getElementById("chineseOption").textContent =
    getCurrentMessage("chinese");
  document.getElementById("englishOption").textContent =
    getCurrentMessage("english");

  // 更新支持的图片类型
  document.getElementById("supportedTypesTitle").textContent =
    getCurrentMessage("supportedImageTypes");
  document.getElementById("imgTagsDesc").innerHTML =
    getCurrentMessage("imgTags");
  document.getElementById("cssBackgroundDesc").textContent = getCurrentMessage(
    "cssBackgroundImages"
  );
  document.getElementById("svgImagesDesc").textContent =
    getCurrentMessage("svgImages");
  document.getElementById("canvasImagesDesc").textContent =
    getCurrentMessage("canvasImages");

  // 提示刷新说明
  const tip = document.getElementById("tipRefreshText");
  if (tip) {
    tip.textContent = getCurrentMessage("tipRefresh");
  }

  // 更新状态文本
  updateStatusText();
}

// 设置语言环境
function setLocale(locale) {
  // 这里我们需要手动设置语言，因为Chrome扩展的i18n API不支持动态切换
  const messages = {
    zh_CN: {
      appName: "图片隐藏器",
      appDescription: "一键隐藏网页中的所有图片",
      hideImages: "隐藏图片",
      showImages: "显示图片",
      imagesHidden: "图片已隐藏",
      imagesVisible: "图片可见",
      hideCurrentPageImages: "隐藏当前网页中的所有图片",
      supportedImageTypes: "此扩展会隐藏以下类型的图片：",
      imgTags: "&lt;img&gt; 标签",
      cssBackgroundImages: "CSS 背景图片",
      svgImages: "SVG 图像",
      canvasImages: "Canvas 图像",
      language: "语言",
      chinese: "中文",
      english: "English",
      tipRefresh: "如果切换后暂未生效，请刷新当前页面再试。",
    },
    en: {
      appName: "Image Hider",
      appDescription: "Hide all images on web pages with one click",
      hideImages: "Hide Images",
      showImages: "Show Images",
      imagesHidden: "Images Hidden",
      imagesVisible: "Images Visible",
      hideCurrentPageImages: "Hide all images on the current page",
      supportedImageTypes:
        "This extension will hide the following types of images:",
      imgTags: "&lt;img&gt; tags",
      cssBackgroundImages: "CSS background images",
      svgImages: "SVG images",
      canvasImages: "Canvas images",
      language: "Language",
      chinese: "中文",
      english: "English",
      tipRefresh:
        "If it doesn't take effect, please refresh the current page and try again.",
    },
  };

  window.currentMessages = messages[locale] || messages["zh_CN"];
}

// 获取当前语言的消息
function getCurrentMessage(key) {
  return window.currentMessages
    ? window.currentMessages[key] || key
    : getMessage(key);
}

// 更新状态文本
function updateStatusText() {
  const statusText = document.getElementById("statusText");
  const toggleSwitch = document.getElementById("toggleSwitch");
  if (statusText && toggleSwitch) {
    statusText.textContent = toggleSwitch.checked
      ? getCurrentMessage("imagesHidden")
      : getCurrentMessage("imagesVisible");
  }
}

// 切换语言
function changeLanguage(locale) {
  chrome.storage.sync.set({ language: locale }, () => {
    // 更新扩展的语言设置
    chrome.runtime.sendMessage({
      action: "changeLanguage",
      language: locale,
    });
    // 重新加载页面以应用新语言
    window.location.reload();
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const toggleSwitch = document.getElementById("toggleSwitch");
  const statusText = document.getElementById("statusText");
  const languageSelect = document.getElementById("languageSelect");

  if (!toggleSwitch || !statusText) return;

  // 从存储中获取当前语言设置
  chrome.storage.sync.get(["language"], (result) => {
    const currentLanguage = result.language || "zh_CN";
    if (languageSelect) {
      languageSelect.value = currentLanguage;
    }
    // 设置当前语言环境
    setLocale(currentLanguage);
    // 初始化页面文本
    updatePageText();
  });

  // 从存储中获取当前状态
  chrome.storage.sync.get(["imagesHidden"], (result) => {
    const imagesHidden = result.imagesHidden || false;

    // 更新UI状态
    toggleSwitch.checked = imagesHidden;
    updateStatusText();
  });

  // 监听语言选择变化
  if (languageSelect) {
    languageSelect.addEventListener("change", (e) => {
      changeLanguage(e.target.value);
    });
  }

  // 监听开关状态变化
  toggleSwitch.addEventListener("change", () => {
    const hideImages = toggleSwitch.checked;

    // 更新状态文本
    updateStatusText();

    // 保存新状态到存储
    chrome.storage.sync.set({ imagesHidden: hideImages });

    // 发送消息给后台脚本执行切换
    chrome.runtime.sendMessage({
      action: "toggleImages",
      hide: hideImages,
    });
  });
});

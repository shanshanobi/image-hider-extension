// 监听来自弹出页的消息
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action && request.action === "toggleImages") {
    // 获取当前活动标签页
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const activeTab = tabs[0];

      // 过滤不支持注入/通信的页面（如 chrome://、edge://、about: 等）
      const url = activeTab && activeTab.url ? activeTab.url : "";
      const isSupportedPage =
        url.startsWith("http://") ||
        url.startsWith("https://") ||
        url.startsWith("file://");

      if (activeTab && isSupportedPage) {
        chrome.tabs.sendMessage(
          activeTab.id,
          {
            action: "toggleImages",
            hide: request.hide,
          },
          (response) => {
            // 防止 "Receiving end does not exist" 未捕获错误
            if (chrome.runtime.lastError) {
              console.debug(
                "tabs.sendMessage failed:",
                chrome.runtime.lastError.message
              );
            }
            // 可选：根据需要处理内容脚本的响应
          }
        );
      } else {
        // 非支持页面：不发送消息，避免报错
        console.debug(
          "Skip sending message: unsupported page or no active tab",
          {
            url,
          }
        );
      }
    });
    return true; // 保持消息通道开放
  }

  if (request.action && request.action === "changeLanguage") {
    // 处理语言切换
    chrome.storage.sync.set({ language: request.language });
    return true;
  }
});

// 当扩展安装时设置默认值
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.sync.set({
    imagesHidden: false,
    language: "zh_CN", // 默认使用中文
  });
});

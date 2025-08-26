// 创建样式元素并添加到页面
const styleElement = document.createElement('style');
styleElement.id = 'image-hider-style';
document.head.appendChild(styleElement);

// 检查存储中的初始状态
chrome.storage.sync.get(['imagesHidden'], (result) => {
  if (result && result.imagesHidden) {
    hideImages();
  }
});

// 监听后台脚本的消息
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'toggleImages') {
    // 根据指令隐藏或显示图片
    if (request.hide) {
      hideImages();
    } else {
      showImages();
    }
  }
});

// 隐藏所有图片的函数
function hideImages() {
  styleElement.textContent = 'img, image, svg, [style*="background-image"], [role="img"], .emoji, .icon, .svg-icon, canvas, picture, figure { display: none !important; visibility: hidden !important; opacity: 0 !important; background-image: none !important; }';
}

// 显示所有图片的函数
function showImages() {
  styleElement.textContent = '';
}

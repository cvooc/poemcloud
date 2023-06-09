const Toast = (function () {
  let toast = null
  function createToast() {
    toast = document.createElement('div')
    toast.style.position = 'fixed'
    Object.assign(toast.style, {
      top: '-100%',
      right: '10px',
      transform: 'translate(-50%, 0)',
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      color: '#fff',
      padding: '16px',
      borderRadius: '4px',
      zIndex: '9999',
      transition: 'top 0.3s'
    })
    document.body.appendChild(toast)
  }
  return {
    showToast: (message, duration = 2000) => {
      if (!toast) {
        createToast()
      } else {
        clearTimeout(toast.showTimeout)
        clearTimeout(toast.hideTimeout)
      }

      toast.textContent = message
      toast.style.top = '-100%' // 重置位置

      setTimeout(() => {
        toast.style.top = '10px' // 从顶部滑动到中间位置
      }, 0)

      toast.showTimeout = setTimeout(() => {
        toast.hideTimeout = setTimeout(() => {
          toast.style.top = '-100%' // 滑动到顶部隐藏
          toast.hideTimeout = setTimeout(() => {
            toast.textContent = ''
          }, 300) // 隐藏动画结束后清空内容
        }, duration)
      }, 0)
    }
  }
})()
export { Toast }


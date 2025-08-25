// 设备检测工具函数
export const isMobileDevice = (): boolean => {
  // 检测屏幕宽度
  const screenWidth = window.innerWidth
  if (screenWidth <= 768) {
    return true
  }
  
  // 检测用户代理
  const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera
  
  // 移动设备正则表达式
  const mobileRegex = /android|avantgo|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|symbian|treo|up\.(browser|link)|vodafone|wap|windows (ce|phone)|xda|xiino/i
  
  return mobileRegex.test(userAgent)
}

// 检测是否为平板设备
export const isTabletDevice = (): boolean => {
  const screenWidth = window.innerWidth
  return screenWidth > 768 && screenWidth <= 1024
}

// 检测是否为桌面设备
export const isDesktopDevice = (): boolean => {
  return !isMobileDevice() && !isTabletDevice()
}

// 获取设备类型
export const getDeviceType = (): 'mobile' | 'tablet' | 'desktop' => {
  if (isMobileDevice()) {
    return 'mobile'
  }
  if (isTabletDevice()) {
    return 'tablet'
  }
  return 'desktop'
} 
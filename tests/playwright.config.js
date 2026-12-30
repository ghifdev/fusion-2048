const { defineConfig } = require('@playwright/test');
const computer = (width, height) => ({ viewport:{ width, height } });
module.exports = defineConfig({
  fullyParallel:true, timeout:20000, reporter:'list',
  webServer:{ command:'python3 -m http.server 8124 --directory ../public', url:'http://localhost:8124/fusion-2048/', reuseExistingServer:true, stderr:'ignore' },
  use:{ baseURL:'http://localhost:8124/fusion-2048/' },
  projects:[
    { name:'computer', use:computer(1440, 900) },
    { name:'small window', use:computer(800, 700) },
    { name:'phone', use:{ viewport:{ width:390, height:844 }, hasTouch:true, isMobile:true } }
  ]
});

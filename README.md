1 安装zustand npx expo install zustand  (兼容expo 版本的)
const { persist, createJSONStorage } = require('zustand/middleware')
动态引入持久化存储
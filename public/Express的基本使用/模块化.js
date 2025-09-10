const express = require('express')
const app = express()
const userRouter = require('./router/user.js')  // 导入路由模块
app.use('/user', userRouter)    // 挂载路由模块
app.listen(80, () => {
    console.log('服务开启在http://127.0.0.1')
})
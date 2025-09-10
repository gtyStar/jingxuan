// 托管静态资源
const express = require('express')
const app = express()
// 通过 express.static() 方法，创建静态资源托管中间件
app.use(express.static('../day2时钟案例'))
app.listen(80, () => {
    console.log('服务器运行在http://127.0.0.1')
})
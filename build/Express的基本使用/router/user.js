const express = require('express')
const router = express.Router() // 创建路由对象
// 定义 请求方法 和 请求路径 对应的 函数
router.get('/', (req, res) => {
    res.send(req.url)
})
router.post('/', (req, res) => {
    res.send(req.url)
})
module.exports = router // 到处路由对象
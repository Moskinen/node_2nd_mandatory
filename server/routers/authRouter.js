import { Router } from 'express'
import db from '../database/connection.js'
import { comparePassword } from '../util/passwordUtil.js'

const router = Router()

router.post('/auth/login', async (req, res) => {
    const { username, password } = req.body
    const admin = db.prepare("SELECT * FROM admins WHERE username = ?").get(username)

    if (!admin || !(await comparePassword(password, admin.password))) {
        return res.status(401).send({ errorMessage: "Wrong username or password" })
    }

    req.session.user = { username: admin.username }
    res.send({ username: admin.username })
})

router.post('/auth/logout', (req, res) => {
    req.session.destroy(() => res.send({ message: "Logged out" }))
})

export default router
import express from 'express'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()
const router = express.Router()

const JWT_SECRET = process.env.JWT_SECRET

router.get('/', (req, res) => {
    try {
        res.status(204).json({ message: 'This a debug log' })
        console.log('User in index page')
    } catch (err) {
        res.status(500).json({ message: 'Internal server error' })
    }
})

router.post('/register', async (req, res) => {
    try {
        const user = req.body

        const salt = await bcrypt.genSalt(10)
        const hashPass = await bcrypt.hash(user.password, salt)

        const userDb = await prisma.user.create({
            data: {
                email: user.email,
                name: user.name,
                password: hashPass
            }
        })
        res.status(201).json(userDb)
    } catch (err) {
        res.status(500).json({ message: 'Server error, try again' })
    }
})

router.post('/login', async (req, res) => {
    try {
        const userInfo = req.body

        // busca o user no db
        const user = await prisma.user.findUnique({
            where: { email: userInfo.email }
        })

        // verifica se tem
        if (!user) {
            return res.status(404).json({ message: 'User not found' })
        }

        // compara o pass em string com o hash do user no db
        const isMatch = await bcrypt.compare(userInfo.password, user.password)

        // verifica se a pass ta errada
        if (!isMatch) {
            return res.status(400).json({ message: 'Wrong password' })
        }

        const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '7d' })

        res.status(200).json(token)
    } catch (err) {
        res.status(500).json({ message: 'Server error, try again' })
    }
})

export default router
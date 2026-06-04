import express from 'express'
import { PrismaClient } from '@prisma/client'

const router = express.Router()
const prisma = new PrismaClient()

router.get('/userslist', async (req, res) => {
    try {
        const users = await prisma.user.findMany({ omit: { password: true } })

        res.status(200).json({ message: 'User list sucessfull', users })
    } catch {
        res.status(500).json({ message: 'Server error' })
    }
})

router.delete('/delete/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id)

        const user = await prisma.user.findUnique({ where: { id } })

        if (!user) {
            return res.status(404).json({ message: 'User not found' })
        }

        await prisma.user.delete({ where: { id } })

        res.status(200).json({ message: 'User deleted' })
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: 'Internal server error' })
    }
})

// delete via body
router.delete('/delete2', async (req, res) => {
    try {
        const id = req.body.id

        const user = await prisma.user.findUnique({ where: { id } })

        if (!user) {
            return res.status(404).json({ message: 'User not found' })
        }

        await prisma.user.delete({ where: { id } })

        res.status(200).json({ message: 'User deleted' })
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: 'Internal server error' })
    }
})

router.get('/listall', async (req, res) => {
    try {

    } catch (e) {
        console.log(`[ERROR] ${e}`)
        res.status(500).json({ message: 'Internal server error' })
    }
})

export default router
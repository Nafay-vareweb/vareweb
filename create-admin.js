import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'
import dotenv from 'dotenv'

dotenv.config()

const prisma = new PrismaClient()

async function createAdmin() {
  const username = process.env.ADMIN_USERNAME || 'admin'
  const password = process.env.ADMIN_PASSWORD || 'admin123'
  const email = process.env.ADMIN_EMAIL || 'admin@vareweb.com'
  const name = process.env.ADMIN_NAME || 'Administrator'

  console.log('--- VareWeb Admin Creator ---')
  console.log(`Target Database: ${process.env.DATABASE_URL?.split('@')[1] || 'Unknown'}`)
  
  const hashedPassword = await bcrypt.hash(password, 12)

  try {
    // Check if user exists
    const existing = await prisma.user.findUnique({ where: { username } })
    if (existing) {
      console.log(`User "${username}" already exists. Updating password...`)
      await prisma.user.update({
        where: { username },
        data: { password: hashedPassword }
      })
    } else {
      const user = await prisma.user.create({
        data: {
          username,
          password: hashedPassword,
          name,
          email,
          role: 'ADMIN',
          isActive: true,
          passwordChangeRequest: false,
        },
      })
      console.log('✅ Admin user created successfully:', user.username)
    }
    console.log(`Login Credentials:`)
    console.log(`Username: ${username}`)
    console.log(`Password: ${password}`)
  } catch (error) {
    console.error('❌ Error creating admin user:', error)
  } finally {
    await prisma.$disconnect()
  }
}

createAdmin()
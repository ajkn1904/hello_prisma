import { PrismaClient } from './generated/prisma'

const prisma = new PrismaClient()

async function others() {
    const sortingUsers = await prisma.user.findMany({
        orderBy: {
            name: 'desc'
        }
    })


    //searching users with order
    const searchingUsers = await prisma.user.findMany({
        where: {
            name: {
                contains: 'na',  //case sensitive
                mode: 'insensitive'  //it will make it case insensitive
            }

        },
        orderBy: {
            id: 'asc'
        }
    })


    //console.log(sortingUsers);
    console.log(searchingUsers);
}

others()
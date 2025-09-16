import { PrismaClient } from "./generated/prisma"

const prisma = new PrismaClient()

async function main() {
    //create a new user
    
    const result = await prisma.user.create({
        data: {
            name: "Nishat",
            email: "nishat@gmail.com",
            profilePhoto: "https://khk.com/nishat.jpg"
        }
    })


    //create multiple users
    const result7 = await prisma.user.createMany({
    data: [
      {
        name: "Alice Johnson",
        email: "alice@example.com",
        profilePhoto: "https://i.pravatar.cc/150?img=1",
      },
      {
        name: "Bob Smith",
        email: "bob@example.com",
        profilePhoto: "https://i.pravatar.cc/150?img=2",
      },
      {
        name: "Charlie Brown",
        email: "charlie@example.com",
        profilePhoto: "https://i.pravatar.cc/150?img=3",
      },
      {
        name: "Diana Prince",
        email: "diana@example.com",
        profilePhoto: "https://i.pravatar.cc/150?img=4",
      },
      {
        name: "Ethan Hunt",
        email: "ethan@example.com",
        profilePhoto: "https://i.pravatar.cc/150?img=5",
      },
      {
        name: "Fiona Gallagher",
        email: "fiona@example.com",
        profilePhoto: "https://i.pravatar.cc/150?img=6",
      },
      {
        name: "George Miller",
        email: "george@example.com",
        profilePhoto: "https://i.pravatar.cc/150?img=7",
      },
      {
        name: "Hannah Lee",
        email: "hannah@example.com",
        profilePhoto: "https://i.pravatar.cc/150?img=8",
      },
      {
        name: "Isaac Newton",
        email: "isaac@example.com",
        profilePhoto: "https://i.pravatar.cc/150?img=9",
      },
      {
        name: "Julia Roberts",
        email: "julia@example.com",
        profilePhoto: "https://i.pravatar.cc/150?img=10",
      },
    ],
  })
    
    

    //get all users
    const result0 = await prisma.user.findMany();


    //get a user by id
    
    const result1 = await prisma.user.findUnique({
        where: {
            id: 4
        }
    })
    

    //get a user if exists or throw an error
    
    const result2 = await prisma.user.findUniqueOrThrow({
        where: {
            id:56
        }
    })
    

    //update a user by id
    
    const result3 = await prisma.user.update({
        where: {
            id:1
        },
        data: {
            name: "Jumana",
            email: "jumana@gmail.com"
        }
    })
    

    //update multiple users
    //const result = await prisma.user.updateMany ---> it returns only count of updated records 
    // and updateManyAndReturn ---> it returns the record with data.
    
    const result4 = await prisma.user.updateManyAndReturn({
        where: {
            profilePhoto: null
        }, 
        data: {
            profilePhoto: "https://default.com/default.jpg",
        }
    })
    

    //delete a user by id
    
    const result5 = await prisma.user.delete({
        where: {
            id:5
        }
    })
    

    //delete multiple users
    
    const result6 = await prisma.user.deleteMany({
        where: {
            id: {
                gt: 2,
                lt: 5
            }
        }
    })
    
    
  

    

    // console.log(result);
    // console.log(result0);
    // console.log(result1);
    // console.log(result2);
    // console.log(result3);
    // console.log(result4);
    // console.log(result5);
    // console.log(result6);
    // console.log(result7);
    
}

main()
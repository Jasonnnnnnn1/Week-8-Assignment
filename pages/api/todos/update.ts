import { prisma } from '@/lib/prisma';

export default async function handler(req,res){
  try{
    const {id,completed} = JSON.parse(req.body);
    const todo = await prisma.todo.update({
      where:{id},
      data:{completed}
    });
    res.json(todo);
  }catch{
    res.status(500).json({error:"update failed"});
  }
}

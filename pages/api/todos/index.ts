import { prisma } from '@/lib/prisma';

export default async function handler(req,res){
  try{
    const todos = await prisma.todo.findMany();
    res.json(todos);
  }catch{
    res.status(500).json({error:"fetch failed"});
  }
}

import { prisma } from '@/lib/prisma';

export default async function handler(req,res){
  try{
    const {title} = JSON.parse(req.body);
    if(!title) return res.status(400).json({error:"title required"});
    const todo = await prisma.todo.create({data:{title}});
    res.json(todo);
  }catch{
    res.status(500).json({error:"create failed"});
  }
}

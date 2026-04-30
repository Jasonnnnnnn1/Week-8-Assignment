import { prisma } from '@/lib/prisma';

export default async function handler(req,res){
  try{
    const {id} = JSON.parse(req.body);
    await prisma.todo.delete({where:{id}});
    res.json({ok:true});
  }catch{
    res.status(500).json({error:"delete failed"});
  }
}

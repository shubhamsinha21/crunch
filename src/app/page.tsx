// "use client";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import prisma from "@/lib/db";
// import { useEffect } from "react"; // since they cant be used in server components
// they can be async too


const Page = async () => {
  const users = await prisma.user.findMany()


  const something = true;
  return <div className={cn("text-red-500 font-bold", 
    something === true && "text-green-400"
  )}>Welcome to the Home Page!

  <Button variant="outline" className="min-h-5 min-w-5 flex hover:bg-blue-500">
    Click me 2
  </Button>
  {JSON.stringify(users)}
  </div>;
}

export default Page;

// everypage file is a server component by default
// hence, we cant use useState or useEffect here directly
// we can use them inside a client component 'use client'
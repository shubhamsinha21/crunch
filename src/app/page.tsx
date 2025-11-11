import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
const Page = () => {
  const something = true;
  return <div className={cn("text-red-500 font-bold", 
    something === true && "text-green-400"
  )}>Welcome to the Home Page!
  <Button variant="outline" className="min-h-5 min-w-5 flex hover:bg-blue-500">
    Click me
  </Button>
  </div>;
}

export default Page;
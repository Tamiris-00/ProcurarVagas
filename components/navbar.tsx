import { Briefcase, Ghost } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";

export default function Navbar() {
    return(
        <nav className="border-b border-gray-200 py-4 px-8 bg-white">
            <div className="container mx-auto flex h-16 items-center px4 justify-between">
                <Link href="/" className="flex items-center font-bold text-lg gap-2 text-xl text-primary">
                <Briefcase className="h-6 w-6 mr-2" />
                Job Tracker
                </Link>
                <div className="flex items-center gap-4 ml-auto">
                    <Link href="/sign-up"> 
                        <Button className="bg-primary hover:bg-primary/90"> Start for Free </Button> 
                    </Link>
                    <Link href="/sign-in" >
                        <Button  variant="ghost" className="text-gray-700 hover:text-black"> Login</Button>
                    </Link>
                </div>
            </div>
        </nav>


    );


}
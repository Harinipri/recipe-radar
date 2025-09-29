import Link from "next/link";
import { ChefHat, Bookmark } from "lucide-react";
import { Button } from "./ui/button";

export default function Header() {
  return (
    <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-40">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <ChefHat className="h-7 w-7 text-primary" />
          <h1 className="text-2xl font-bold font-headline tracking-tight">
            Recipe Radar
          </h1>
        </Link>
        <nav>
          <Button variant="ghost" asChild>
            <Link href="/saved">
              <Bookmark className="mr-2 h-4 w-4" />
              Saved Recipes
            </Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}

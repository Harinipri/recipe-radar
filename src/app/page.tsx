import Header from "@/components/header";
import RecipeGenerator from "@/components/recipe-generator";

export default function Home() {
  return (
    <>
      <Header />
      <main className="container mx-auto px-4 py-8">
        <RecipeGenerator />
      </main>
    </>
  );
}

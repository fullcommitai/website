import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Home() {
  return (
    <main className="flex-1 flex items-center justify-center p-8">
      <Card className="w-full max-w-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold">Full Commit 🏂</CardTitle>
          <CardDescription>
            Your project is ready. Start building something great.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4 items-center">
          <p className="text-muted-foreground text-sm text-center">
            Next.js · TypeScript · Tailwind CSS · shadcn/ui
          </p>
          <div className="flex gap-3">
            <Button render={<a href="https://nextjs.org/docs" target="_blank" rel="noopener" />}>
              Docs
            </Button>
            <Button
              variant="outline"
              render={<a href="https://ui.shadcn.com" target="_blank" rel="noopener" />}
            >
              Components
            </Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}

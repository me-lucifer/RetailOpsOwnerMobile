import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="p-4">
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Welcome, Owner</h1>
        <p className="text-muted-foreground">Here's your business snapshot.</p>
      </header>
      <main>
        <Card className="bg-white shadow-lg rounded-[var(--radius)]">
          <CardHeader>
            <CardTitle>Getting Started</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">
              Your mobile dashboard is ready. We'll guide you through managing your retail operations efficiently.
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

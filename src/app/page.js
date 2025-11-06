import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Lock, Users, Zap } from "lucide-react";

export default function Home() {
  const features = [
    {
      icon: Shield,
      title: "Secure Authentication",
      description: "Multi-provider authentication with NextAuth.js including Google, GitHub, and credentials."
    },
    {
      icon: Lock,
      title: "Data Protection",
      description: "Password hashing with bcrypt, input validation with Zod, and secure database operations."
    },
    {
      icon: Users,
      title: "User Management",
      description: "Complete user registration, login, and profile management with role-based access control."
    },
    {
      icon: Zap,
      title: "Modern Stack",
      description: "Built with Next.js 15, React 19, Prisma ORM, and TailwindCSS for optimal performance."
    }
  ];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center space-y-8">
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Next.js Secure Project
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          A modern, secure web application built with Next.js, featuring authentication, 
          data validation, and best security practices.
        </p>
        <div className="flex gap-4 justify-center">
          <Button asChild size="lg">
            <Link href="/auth/signup">Get Started</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/posts">View Posts</Link>
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="space-y-8">
        <h2 className="text-3xl font-bold text-center">Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="transition-shadow hover:shadow-lg">
                <CardHeader>
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle>{feature.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="text-center space-y-8">
        <h2 className="text-3xl font-bold">Built with Modern Technologies</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            "Next.js 15",
            "React 19",
            "TailwindCSS",
            "Prisma ORM",
            "NextAuth.js",
            "TypeScript",
            "Zod Validation",
            "PostgreSQL"
          ].map((tech) => (
            <div key={tech} className="p-4 rounded-lg bg-muted">
              <p className="font-medium">{tech}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

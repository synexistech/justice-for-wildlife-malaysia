"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Scale } from "lucide-react";

export default function RegisterPage() {
    return (
        <div className="container relative h-screen flex-col items-center justify-center grid lg:max-w-none lg:grid-cols-2 lg:px-0">
            <div className="relative hidden h-full flex-col bg-muted p-10 text-white dark:border-r lg:flex">
                <div className="absolute inset-0 bg-slate-900" />
                <div className="absolute inset-0 bg-[url('/register-bg.png')] bg-cover bg-center opacity-30" />
                <div className="relative z-20 flex items-center text-lg font-medium">
                    <Scale className="mr-2 h-6 w-6 text-yellow-500" />
                    Justice For Wildlife Malaysia
                </div>
                <div className="relative z-20 mt-auto">
                    <blockquote className="space-y-2">
                        <p className="text-lg">
                            &ldquo;Protecting our wildlife is protecting our heritage.&rdquo;
                        </p>
                    </blockquote>
                </div>
            </div>
            <div className="lg:p-8">
                <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px]">
                    <div className="flex flex-col space-y-2 text-center">
                        <h1 className="text-2xl font-semibold tracking-tight">
                            Request Access
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            Access is restricted to authorized personnel. Please submit your details for verification.
                        </p>
                    </div>
                    <div className="grid gap-6">
                        <form>
                            <div className="grid gap-2">
                                <div className="grid gap-1">
                                    <Label htmlFor="name">Full Name</Label>
                                    <Input id="name" placeholder="John Doe" type="text" />
                                </div>
                                <div className="grid gap-1">
                                    <Label htmlFor="email">Official Email</Label>
                                    <Input id="email" placeholder="name@jwm.gov.my" type="email" />
                                </div>
                                <div className="grid gap-1">
                                    <Label htmlFor="department">Department/Agency</Label>
                                    <Input id="department" placeholder="e.g. PERHILITAN" type="text" />
                                </div>
                                <Button type="submit" className="mt-2">
                                    Submit Request
                                </Button>
                            </div>
                        </form>
                    </div>
                    <p className="px-8 text-center text-sm text-muted-foreground">
                        <Link
                            href="/login"
                            className="hover:text-brand underline underline-offset-4"
                        >
                            Back to Login
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

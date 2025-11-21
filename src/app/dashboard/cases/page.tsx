"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Search, Filter, FileText, Download } from "lucide-react";
import Link from "next/link";

// Mock Data
const cases = [
    { id: "JWM-2025-001", title: "PP v. Ah Meng", species: "Malayan Tiger", offense: "Illegal Possession", date: "2025-01-15", status: "Trial" },
    { id: "JWM-2025-002", title: "PP v. Makhluk Allah", species: "Pangolin Scales", offense: "Trafficking", date: "2025-02-10", status: "Convicted" },
    { id: "JWM-2025-003", title: "PP v. John Doe", species: "Sun Bear", offense: "Online Sale", date: "2025-03-05", status: "Investigation" },
    { id: "JWM-2025-004", title: "PP v. Ali Baba", species: "Asian Elephant", offense: "Poaching", date: "2025-03-20", status: "Trial" },
    { id: "JWM-2025-005", title: "PP v. Tan Ah Kow", species: "Helmeted Hornbill", offense: "Smuggling", date: "2025-04-01", status: "Appeal" },
];

export default function CasesPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Case Repository</h2>
                    <p className="text-muted-foreground">
                        Search and access Grounds of Judgment and case files.
                    </p>
                </div>
                <div className="flex gap-2 w-full md:w-auto">
                    <Button onClick={() => alert("Case Filing Module is under maintenance.")}>
                        <FileText className="mr-2 h-4 w-4" /> New Case Filing
                    </Button>
                </div>
            </div>

            {/* Search and Filter Bar */}
            <Card>
                <CardContent className="p-4 flex flex-col md:flex-row gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search cases by ID, species, or keyword..."
                            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 pl-9"
                        />
                    </div>
                    <Button variant="outline">
                        <Filter className="mr-2 h-4 w-4" /> Filters
                    </Button>
                </CardContent>
            </Card>

            {/* Cases List */}
            <div className="grid gap-4">
                {cases.map((c) => (
                    <Card key={c.id}>
                        <CardContent className="p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                            <div className="flex gap-4 items-start">
                                <div className="h-10 w-10 rounded bg-slate-100 flex items-center justify-center text-slate-500">
                                    <FileText className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="font-semibold text-lg">{c.title}</h3>
                                    <div className="flex flex-wrap gap-2 text-sm text-muted-foreground mt-1">
                                        <span className="font-mono text-xs bg-slate-100 px-2 py-0.5 rounded">{c.id}</span>
                                        <span>•</span>
                                        <span>{c.species}</span>
                                        <span>•</span>
                                        <span>{c.offense}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
                                <div className="text-right mr-4">
                                    <div className="text-sm font-medium">{c.date}</div>
                                    <div className={`text-xs font-semibold ${c.status === 'Convicted' ? 'text-green-600' :
                                        c.status === 'Trial' ? 'text-yellow-600' : 'text-blue-600'
                                        }`}>
                                        {c.status}
                                    </div>
                                </div>
                                <Button variant="outline" size="sm">
                                    <Download className="h-4 w-4" />
                                </Button>
                                <Link href={`/dashboard/cases/${c.id}`}>
                                    <Button size="sm">View Details</Button>
                                </Link>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}

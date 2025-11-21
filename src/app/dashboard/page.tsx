import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { FileText, Gavel, AlertTriangle, Search, Filter } from "lucide-react";

export default function DashboardPage() {
    return (
        <div className="space-y-8">
            {/* Stats Row */}
            <div className="grid gap-4 md:grid-cols-3">
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Cases</CardTitle>
                        <FileText className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold">1,284</div>
                        <p className="text-xs text-muted-foreground">+12% from last month</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Conviction Rate</CardTitle>
                        <Gavel className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-600">87.5%</div>
                        <p className="text-xs text-muted-foreground">+2.1% from last year</p>
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">High Priority Species</CardTitle>
                        <AlertTriangle className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-yellow-600">15</div>
                        <p className="text-xs text-muted-foreground">Requiring immediate attention</p>
                    </CardContent>
                </Card>
            </div>

            {/* Recent Cases Section */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold tracking-tight">Recent Filings</h2>
                    <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                            <Filter className="mr-2 h-4 w-4" /> Filter
                        </Button>
                        <Button size="sm">
                            <Search className="mr-2 h-4 w-4" /> Search Repository
                        </Button>
                    </div>
                </div>

                <Card>
                    <div className="relative w-full overflow-auto">
                        <table className="w-full caption-bottom text-sm text-left">
                            <thead className="[&_tr]:border-b">
                                <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                                    <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Case No.</th>
                                    <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Species Involved</th>
                                    <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Offense</th>
                                    <th className="h-12 px-4 align-middle font-medium text-muted-foreground">State</th>
                                    <th className="h-12 px-4 align-middle font-medium text-muted-foreground">Status</th>
                                    <th className="h-12 px-4 align-middle font-medium text-muted-foreground text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="[&_tr:last-child]:border-0">
                                <tr className="border-b transition-colors hover:bg-muted/50">
                                    <td className="p-4 font-medium">PP v. Ah Meng</td>
                                    <td className="p-4">Malayan Tiger (Panthera tigris jacksoni)</td>
                                    <td className="p-4">Illegal Possession</td>
                                    <td className="p-4">Kelantan</td>
                                    <td className="p-4"><span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-yellow-500/10 text-yellow-600">Trial</span></td>
                                    <td className="p-4 text-right">
                                        <Link href="/dashboard/cases/JWM-2025-001">
                                            <Button variant="ghost" size="sm">View</Button>
                                        </Link>
                                    </td>
                                </tr>
                                <tr className="border-b transition-colors hover:bg-muted/50">
                                    <td className="p-4">PP v. Makhluk Allah</td>
                                    <td className="p-4">Pangolin Scales (200kg)</td>
                                    <td className="p-4">International Trafficking</td>
                                    <td className="p-4">Selangor</td>
                                    <td className="p-4"><span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-green-500/10 text-green-600">Convicted</span></td>
                                    <td className="p-4 text-right">
                                        <Link href="/dashboard/cases/JWM-2025-002">
                                            <Button variant="ghost" size="sm">View</Button>
                                        </Link>
                                    </td>
                                </tr>
                                <tr className="border-b transition-colors hover:bg-muted/50">
                                    <td className="p-4">PP v. John Doe</td>
                                    <td className="p-4">Sun Bear Cub</td>
                                    <td className="p-4">Online Sale</td>
                                    <td className="p-4">Johor</td>
                                    <td className="p-4"><span className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-blue-500/10 text-blue-600">Investigation</span></td>
                                    <td className="p-4 text-right">
                                        <Link href="/dashboard/cases/JWM-2025-003">
                                            <Button variant="ghost" size="sm">View</Button>
                                        </Link>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </Card>
            </div>
        </div>
    );
}

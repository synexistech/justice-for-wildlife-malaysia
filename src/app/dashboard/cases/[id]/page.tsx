import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, FileText, Download, Gavel } from "lucide-react";
import Link from "next/link";

export default function CaseDetailPage({ params }: { params: { id: string } }) {
    // In a real app, fetch data based on params.id
    const caseId = params.id;

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <Link href="/dashboard/cases">
                    <Button variant="ghost" size="icon">
                        <ArrowLeft className="h-4 w-4" />
                    </Button>
                </Link>
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Case Details: {caseId}</h2>
                    <p className="text-muted-foreground">
                        Public Prosecutor v. Defendant Name
                    </p>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                <div className="md:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <FileText className="h-5 w-5" /> Grounds of Judgment
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="prose max-w-none text-sm text-slate-600">
                            <p>
                                <strong>JUDGMENT OF THE COURT</strong>
                            </p>
                            <p>
                                1. The accused was charged under Section 68(1)(b) of the Wildlife Conservation Act 2010 [Act 716] for unlawful possession of a totally protected wildlife species...
                            </p>
                            <p>
                                2. The prosecution has successfully proven a prima facie case...
                            </p>
                            <p>
                                3. The defense failed to raise a reasonable doubt...
                            </p>
                            <p>
                                4. The court hereby sentences the accused to...
                            </p>
                            <div className="mt-8 p-4 bg-slate-50 border rounded-md flex items-center justify-between">
                                <span className="font-medium">Full_Judgment_{caseId}.pdf</span>
                                <Button variant="outline" size="sm">
                                    <Download className="mr-2 h-4 w-4" /> Download PDF
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-sm font-medium text-muted-foreground">Case Information</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div>
                                <label className="text-xs font-semibold text-muted-foreground uppercase">Status</label>
                                <div className="font-medium text-green-600 flex items-center gap-2">
                                    <Gavel className="h-4 w-4" /> Convicted
                                </div>
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-muted-foreground uppercase">Offense Date</label>
                                <div className="font-medium">15 Jan 2025</div>
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-muted-foreground uppercase">Location</label>
                                <div className="font-medium">Hulu Perak, Perak</div>
                            </div>
                            <div>
                                <label className="text-xs font-semibold text-muted-foreground uppercase">Species Involved</label>
                                <div className="font-medium">Malayan Tiger (Panthera tigris jacksoni)</div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}

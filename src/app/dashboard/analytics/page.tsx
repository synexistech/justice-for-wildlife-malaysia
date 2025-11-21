"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from 'recharts';
import { HotspotMap } from "@/components/hotspot-map";

const crimeData = [
    { state: 'Kelantan', cases: 45 },
    { state: 'Perak', cases: 38 },
    { state: 'Pahang', cases: 32 },
    { state: 'Johor', cases: 28 },
    { state: 'Selangor', cases: 25 },
    { state: 'Sabah', cases: 20 },
    { state: 'Sarawak', cases: 15 },
];

const speciesData = [
    { name: 'Mammals', value: 60 },
    { name: 'Birds', value: 25 },
    { name: 'Reptiles', value: 15 },
];

const trendData = [
    { year: '2021', convictionRate: 65 },
    { year: '2022', convictionRate: 72 },
    { year: '2023', convictionRate: 78 },
    { year: '2024', convictionRate: 82 },
    { year: '2025', convictionRate: 88 },
];

const COLORS = ['#0f766e', '#f59e0b', '#ef4444', '#3b82f6'];

export default function AnalyticsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold tracking-tight">Judicial Analytics</h2>
                <p className="text-muted-foreground">
                    Real-time data visualization of wildlife crime trends and prosecution outcomes.
                </p>
            </div>

            {/* Hotspot Map Section */}
            <Card className="border-yellow-500/20 bg-slate-950 text-white overflow-hidden">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                        </span>
                        Geospatial Crime Hotspots
                    </CardTitle>
                    <CardDescription className="text-slate-400">Real-time heatmap of reported wildlife offenses across Peninsular Malaysia.</CardDescription>
                </CardHeader>
                <CardContent className="p-0">
                    <HotspotMap />
                </CardContent>
            </Card>

            <div className="grid gap-6 md:grid-cols-2">
                {/* Bar Chart: Cases by State */}
                <Card className="col-span-2 lg:col-span-1">
                    <CardHeader>
                        <CardTitle>Wildlife Crime Cases by State</CardTitle>
                        <CardDescription>Top states with reported wildlife offenses in 2025.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={crimeData} layout="vertical" margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" horizontal={false} />
                                    <XAxis type="number" />
                                    <YAxis dataKey="state" type="category" width={80} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: 'white', borderRadius: '8px', border: '1px solid #e2e8f0' }}
                                        cursor={{ fill: 'transparent' }}
                                    />
                                    <Bar dataKey="cases" fill="#0f766e" radius={[0, 4, 4, 0]} barSize={20} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                {/* Pie Chart: Species Distribution */}
                <Card className="col-span-2 lg:col-span-1">
                    <CardHeader>
                        <CardTitle>Species Category Distribution</CardTitle>
                        <CardDescription>Breakdown of seized species types.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={speciesData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={60}
                                        outerRadius={80}
                                        fill="#8884d8"
                                        paddingAngle={5}
                                        dataKey="value"
                                    >
                                        {speciesData.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                    <Legend verticalAlign="bottom" height={36} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>

                {/* Line Chart: Conviction Rate Trend */}
                <Card className="col-span-2">
                    <CardHeader>
                        <CardTitle>National Conviction Rate Trend (5 Years)</CardTitle>
                        <CardDescription>Percentage of successful prosecutions.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="h-[300px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={trendData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                                    <XAxis dataKey="year" />
                                    <YAxis domain={[0, 100]} />
                                    <Tooltip />
                                    <Line type="monotone" dataKey="convictionRate" stroke="#f59e0b" strokeWidth={3} activeDot={{ r: 8 }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "lucide-react"; // Wait, Badge is not in lucide. I'll use a span or make a Badge component. I'll use a span for now.

const speciesList = [
    {
        name: "Malayan Tiger",
        scientific: "Panthera tigris jacksoni",
        status: "Critically Endangered",
        color: "text-red-600 bg-red-100",
        desc: "Less than 150 individuals remain in the wild. Poaching for skins and body parts is the primary threat."
    },
    {
        name: "Sunda Pangolin",
        scientific: "Manis javanica",
        status: "Critically Endangered",
        color: "text-red-600 bg-red-100",
        desc: "The most trafficked mammal in the world. Scales are used in traditional medicine."
    },
    {
        name: "Bornean Sun Bear",
        scientific: "Helarctos malayanus euryspilus",
        status: "Vulnerable",
        color: "text-yellow-600 bg-yellow-100",
        desc: "Threatened by habitat loss and poaching for bear bile."
    },
    {
        name: "Asian Elephant",
        scientific: "Elephas maximus",
        status: "Endangered",
        color: "text-orange-600 bg-orange-100",
        desc: "Human-elephant conflict and habitat fragmentation are major issues."
    },
    {
        name: "Helmeted Hornbill",
        scientific: "Rhinoplax vigil",
        status: "Critically Endangered",
        color: "text-red-600 bg-red-100",
        desc: "Hunted for their 'red ivory' casques."
    },
    {
        name: "Malayan Tapir",
        scientific: "Tapirus indicus",
        status: "Endangered",
        color: "text-orange-600 bg-orange-100",
        desc: "Victims of roadkill and deforestation."
    },
];

export default function SpeciesPage() {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold tracking-tight">Species Briefings</h2>
                <p className="text-muted-foreground">
                    Comprehensive legal and biological data for protected species in Malaysia.
                </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {speciesList.map((species) => (
                    <Card key={species.name} className="flex flex-col">
                        <CardHeader>
                            <div className="flex justify-between items-start">
                                <div>
                                    <CardTitle className="text-xl">{species.name}</CardTitle>
                                    <CardDescription className="italic">{species.scientific}</CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="flex-1">
                            <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent ${species.color} mb-4`}>
                                {species.status}
                            </span>
                            <p className="text-sm text-muted-foreground">
                                {species.desc}
                            </p>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full">View Briefing Document (PDF)</Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
}

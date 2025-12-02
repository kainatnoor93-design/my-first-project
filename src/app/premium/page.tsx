'use client';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Gem, Video, Zap, CalendarPlus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const features = [
    {
        icon: <Zap className="h-5 w-5"/>,
        title: "1:1 Diet Coaching",
        description: "Get personalized guidance and meal plans from our AI dietitian to achieve your health goals faster.",
        cta: "Get Your Plan",
        link: "/tools"
    },
    {
        icon: <Video className="h-5 w-5"/>,
        title: "Video/Audio Consultation",
        description: "Connect with healthcare professionals for live consultations directly through the app.",
        cta: "Book a Consultation",
        link: "/appointments"
    },
    {
        icon: <CalendarPlus className="h-5 w-5"/>,
        title: "Weekly Check-ins",
        description: "Receive continuous support and plan adjustments with regular progress reviews from your dedicated coach.",
        cta: "Schedule a Check-in",
        link: "/appointments"
    }
]

export default function PremiumPage() {
    const router = useRouter();

    return (
        <div className="flex flex-col gap-8 p-4 md:p-8">
            <header className="text-center">
                <div className="inline-block p-4 bg-primary/10 rounded-full mb-4">
                     <Gem className="h-10 w-10 text-primary"/>
                </div>
                <h1 className="text-4xl font-bold text-foreground font-headline">Unlock All Premium Features</h1>
                <p className="text-muted-foreground max-w-2xl mx-auto mt-2">
                    Take your wellness journey to the next level with personalized coaching and direct access to healthcare professionals.
                </p>
            </header>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {features.map((feature, index) => (
                    <Card key={index} className="flex flex-col">
                        <CardHeader className="items-center text-center">
                            <div className="p-3 bg-primary/20 rounded-full text-primary">
                                {feature.icon}
                            </div>
                            <CardTitle>{feature.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <CardDescription className="text-center">{feature.description}</CardDescription>
                        </CardContent>
                        <CardFooter>
                            <Button asChild className="w-full">
                                <Link href={feature.link}>
                                  {feature.cta}
                                </Link>
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
}

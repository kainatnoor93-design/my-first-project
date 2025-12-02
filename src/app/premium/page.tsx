'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Gem, MessageSquareText, Video, Zap } from "lucide-react";
import Image from "next/image";

const features = [
    {
        icon: <Zap className="h-5 w-5"/>,
        title: "1:1 Diet Coaching",
        description: "Get personalized guidance and meal plans from a certified dietitian to achieve your health goals faster."
    },
    {
        icon: <Video className="h-5 w-5"/>,
        title: "Video/Audio Consultation",
        description: "Connect with healthcare professionals for live consultations directly through the app."
    },
    {
        icon: <Check className="h-5 w-5"/>,
        title: "Weekly Check-ins",
        description: "Receive continuous support and plan adjustments with regular progress reviews from your dedicated coach."
    }
]

const handleContactUs = () => {
    const whatsAppNumber = "923353264979"; // Replace with your business number
    const message = "Hi! I'm interested in learning more about the premium features on WellPath.";
    const encodedMessage = encodeURIComponent(message);
    const url = `https://wa.me/${whatsAppNumber}?text=${encodedMessage}`;
    window.open(url, '_blank');
}

export default function PremiumPage() {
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
                    <Card key={index}>
                        <CardHeader className="items-center text-center">
                            <div className="p-3 bg-primary/20 rounded-full text-primary">
                                {feature.icon}
                            </div>
                            <CardTitle>{feature.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <CardDescription className="text-center">{feature.description}</CardDescription>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <Card className="max-w-5xl mx-auto w-full bg-gradient-to-r from-primary/80 to-primary text-primary-foreground">
                <CardHeader>
                    <CardTitle>Coming Soon!</CardTitle>
                    <CardDescription className="text-primary-foreground/80">
                        We are putting the final touches on our premium services. Click the button below to get notified and be the first to know when we launch!
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Button variant="secondary" size="lg" className="w-full md:w-auto" onClick={handleContactUs}>
                        <MessageSquareText className="mr-2"/>
                        Contact Us For Early Access
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}

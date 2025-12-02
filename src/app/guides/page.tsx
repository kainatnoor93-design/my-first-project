'use client';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { guides, type Guide } from '@/lib/guides';
import { BookOpen, MessageSquareText } from "lucide-react";

export default function GuidesPage() {

    const handleLearnMore = (guideName: string) => {
        const whatsAppNumber = "923353264979"; // Replace with your business number
        const message = `Hi! I'm interested in learning more about the "${guideName}" digital product.`;
        const encodedMessage = encodeURIComponent(message);
        const url = `https://wa.me/${whatsAppNumber}?text=${encodedMessage}`;
        window.open(url, '_blank');
    }

    return (
        <div className="flex flex-col gap-8 p-4 md:p-8">
            <header>
                <h1 className="text-3xl font-bold text-foreground font-headline flex items-center gap-2">
                    <BookOpen className="h-8 w-8 text-primary"/>
                    Guides, eBooks & Challenges
                </h1>
                <p className="text-muted-foreground">Browse our collection of digital products to supercharge your wellness journey.</p>
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {guides.map(guide => (
                    <Card key={guide.id} className="flex flex-col">
                        <CardHeader>
                            <div className="relative w-full h-48 mb-4">
                                <Image 
                                    src={guide.imageUrl} 
                                    alt={guide.title}
                                    fill
                                    className="rounded-lg object-cover"
                                    data-ai-hint={guide.imageHint}
                                />
                            </div>
                            <CardTitle>{guide.title}</CardTitle>
                            <CardDescription>{guide.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow">
                           <p className="text-2xl font-bold text-primary">{guide.price}</p>
                        </CardContent>
                        <CardFooter>
                            <Button className="w-full" onClick={() => handleLearnMore(guide.title)}>
                                <MessageSquareText className="mr-2 h-4 w-4"/>
                                Learn More & Purchase
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
}

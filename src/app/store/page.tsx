'use client';
import { useState } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { products, type Product } from '@/lib/products';
import { useMedicationStore } from '@/hooks/use-medication-store';
import { useToast } from "@/hooks/use-toast";
import { CheckCircle, PlusCircle, ShoppingCart } from "lucide-react";

export default function StorePage() {
    const { addMedication } = useMedicationStore();
    const { toast } = useToast();
    const [addedProducts, setAddedProducts] = useState<Set<string>>(new Set());

    const handleAddProduct = (product: Product) => {
        addMedication({
            name: product.name,
            dosage: product.dosage,
            inventory: 30, // Default inventory
            refillThreshold: 7, // Default threshold
            schedule: {
                frequency: 'daily',
                times: ['09:00'], // Default time
            },
        });
        
        toast({
            title: "Product Added",
            description: `${product.name} has been added to your medication list.`,
        });

        setAddedProducts(prev => new Set(prev).add(product.id));
    };

    return (
        <div className="flex flex-col gap-8 p-4 md:p-8">
            <header>
                <h1 className="text-3xl font-bold text-foreground font-headline flex items-center gap-2">
                    <ShoppingCart className="h-8 w-8 text-primary"/>
                    Health & Wellness Store
                </h1>
                <p className="text-muted-foreground">Browse supplements and wellness products to add to your tracking list.</p>
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {products.map(product => (
                    <Card key={product.id} className="flex flex-col">
                        <CardHeader>
                            <div className="relative w-full h-40 mb-4">
                                <Image 
                                    src={product.imageUrl} 
                                    alt={product.name}
                                    fill
                                    className="rounded-lg object-cover"
                                    data-ai-hint={product.imageHint}
                                />
                            </div>
                            <CardTitle>{product.name}</CardTitle>
                            <CardDescription>{product.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow">
                            <p className="text-sm text-muted-foreground"><strong>Suggested Use:</strong> {product.dosage}</p>
                        </CardContent>
                        <CardFooter>
                            <Button 
                                className="w-full"
                                onClick={() => handleAddProduct(product)}
                                disabled={addedProducts.has(product.id)}
                            >
                                {addedProducts.has(product.id) ? (
                                    <>
                                      <CheckCircle className="mr-2 h-4 w-4"/> Added to List
                                    </>
                                ) : (
                                    <>
                                       <PlusCircle className="mr-2 h-4 w-4"/> Add to List
                                    </>
                                )}
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
}

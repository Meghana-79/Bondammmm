"use client"

import React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Gift, Sparkles } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export function Offers() {
  const offers = [
    // Laptop Offers
    {
      id: 1,
      category: "Laptop",
      title: "Dell Inspiron 15 - 10% Off",
      description: "Get 10% off on Dell Inspiron 15 series laptops.",
      image: "/laptop1.jpg",
      discount: 10,
      valid_till: "30 Sep 2025",
      link: "#",
    },
    {
      id: 2,
      category: "Laptop",
      title: "HP Pavilion - Free Mouse",
      description: "Buy HP Pavilion laptops and get a free wireless mouse.",
      image: "/hp-gaming-laptop.jpg",
      discount: null,
      valid_till: "15 Oct 2025",
      link: "#",
    },

    // Sports Offers
    {
      id: 3,
      category: "Sports",
      title: "Nike Shoes",
      description: "Latest Nike sports shoes for all activities.",
      image: "/nike-shoes.jpg", // <-- image path from public folder
      price: 4500,
      link: "#",
    },
    {
      id: 4,
      category: "Sports",
      title: "Gym Accessories - Buy 1 Get 1",
      description: "Buy 1 Gym accessory and get another free.",
      image: "/sports-fitness-equipment.png", // <-- CORRECTED path
      discount: null,
      valid_till: "10 Oct 2025",
      link: "#",
    },
    

    // Food Offers
    {
      id: 5,
      category: "Food",
      title: "Pizza - 50% Off",
      description: "Get 50% off on your first online pizza order.",
      image: "/pizza.jpeg", // <-- updated image path
      discount: 50,
      valid_till: "25 Sep 2025",
      link: "#",
    },
    {
      id: 6,
      category: "Food",
      title: "Burger Combo - Free Drink",
      description: "Order a burger combo and get a free drink.",
      image: "/food2.jpg",
      discount: null,
      valid_till: "30 Sep 2025",
      link: "#",
    },

    // New Offer - Healthy Snack Food
    {
      id: 7,
      category: "Food",
      title: "Healthy Snack Food",
      description: "Special offer on nutritious snacks!",
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80",
      discount: null,
      valid_till: "20 Oct 2025",
      link: "#",
    },
  ]

  const accentColors = [
    "border-t-pink-500",
    "border-t-red-500",
    "border-t-purple-500",
    "border-t-cyan-500",
    "border-t-amber-500",
    "border-t-green-500",
  ]

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-white to-cyan-50">
      <div className="container mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-red-500 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
          Offers
        </div>
        <h2 className="text-4xl lg:text-5xl font-bold mb-12">
          <span className="bg-gradient-to-r from-pink-500 to-red-500 bg-clip-text text-transparent">
            Special
          </span>{" "}
          Offers
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {offers.map((offer, index) => {
            const accentColor = accentColors[index % accentColors.length]
            return (
              <Card
                key={offer.id}
                className={`group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg overflow-hidden ${accentColor} border-t-4`}
              >
                <CardContent className="p-0">
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={offer.image}
                      alt={offer.title}
                      className="w-full h-auto rounded mb-2"
                    />
                    {offer.discount && (
                      <Badge className="absolute top-3 left-3 bg-gradient-to-r from-red-500 to-pink-500 text-white border-0 shadow-lg">
                        {offer.discount}% OFF
                      </Badge>
                    )}
                  </div>

                  <div className="p-6 bg-white space-y-3">
                    <h3 className="font-bold text-lg line-clamp-2 text-gray-800">{offer.title}</h3>
                    <p className="text-sm text-gray-600 line-clamp-2">{offer.description}</p>

                    <div className="flex items-center justify-between pt-2">
                      <div className="text-sm text-green-600 font-medium">
                        ✓ Valid till: {offer.valid_till}
                      </div>

                      <Button
                        size="sm"
                        className="bg-gradient-to-r from-primary to-cyan-600 hover:from-cyan-600 hover:to-primary text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                        asChild
                      >
                        <Link href={offer.link}>
                          <Gift className="h-4 w-4 mr-2" />
                          Claim
                        </Link>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <div className="text-center">
          <Button
            variant="outline"
            size="lg"
            className="border-2 border-pink-500 text-pink-500 hover:bg-pink-500 hover:text-white transition-all duration-300 px-8 py-3 text-lg font-semibold bg-transparent"
            asChild
          >
            <Link href="/offers">
              <Sparkles className="mr-2 h-5 w-5" />
              View All Offers
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

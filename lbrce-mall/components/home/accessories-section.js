"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ShoppingCart, Heart, Sparkles, TrendingUp } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export function CollegeAccessories() {
  const [accessories, setAccessories] = useState([])

  useEffect(() => {
    const sampleAccessories = [
      {
        id: 1,
        title: "Leather Belt",
        description: "Durable leather belt suitable for uniforms.",
        price: 299,
        compare_at_price: 399,
        image: "/accessories/belt.jpg",
      },
      {
        id: 2,
        title: "Sports Shoes",
        description: "Comfortable sports shoes for college activities.",
        price: 1299,
        compare_at_price: 1599,
        image: "/accessories/shoes.jpg",
      },
      {
        id: 3,
        title: "ID Card Holder",
        description: "Sturdy ID card holder for daily use.",
        price: 149,
        compare_at_price: null,
        image: "C:\Users\megha\Downloads\id.jpeg",
      },
      {
        id: 4,
        title: "College Bag",
        description: "Spacious bag to carry books and essentials.",
        price: 899,
        compare_at_price: 1099,
        image: "/accessories/bag.jpg",
      },
      {
        id: 5,
        title: "Uniform Shirt",
        description: "Official college uniform shirt.",
        price: 499,
        compare_at_price: 599,
        image: "/accessories/uniform.jpg",
      },
      {
        id: 6,
        title: "Apron",
        description: "Practical apron for lab and workshops.",
        price: 249,
        compare_at_price: 349,
        image: "/accessories/apron.jpg",
      },
    ]
    setAccessories(sampleAccessories)
  }, [])

  const accentColors = [
    "border-t-blue-500",
    "border-t-purple-500",
    "border-t-amber-500",
    "border-t-green-500",
    "border-t-red-500",
    "border-t-cyan-500",
  ]

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-white to-cyan-50">
      <div className="container mx-auto text-center">
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
          <TrendingUp className="h-4 w-4" />
          Accessories
        </div>
        <h2 className="text-4xl lg:text-5xl font-bold mb-12">
          <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
            College
          </span>{" "}
          Accessories
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {accessories.map((item, index) => {
            const accentColor = accentColors[index % accentColors.length]
            return (
              <Card
                key={item.id}
                className={`group hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-0 shadow-lg overflow-hidden ${accentColor} border-t-4`}
              >
                <CardContent className="p-0">
                  <div className="relative aspect-square overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {item.compare_at_price && item.compare_at_price > item.price && (
                      <Badge className="absolute top-3 left-3 bg-gradient-to-r from-red-500 to-pink-500 text-white border-0 shadow-lg">
                        {Math.round(((item.compare_at_price - item.price) / item.compare_at_price) * 100)}% OFF
                      </Badge>
                    )}
                    <Button
                      size="sm"
                      className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-white/90 hover:bg-white text-gray-700 hover:text-red-500 shadow-lg"
                    >
                      <Heart className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="p-6 bg-white space-y-3">
                    <h3 className="font-bold text-lg line-clamp-2 text-gray-800">{item.title}</h3>
                    <p className="text-sm text-gray-600 line-clamp-2">{item.description}</p>

                    <div className="flex items-center justify-between pt-2">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <span className="font-bold text-xl text-gray-800">₹{item.price}</span>
                          {item.compare_at_price && (
                            <span className="text-sm text-gray-400 line-through">₹{item.compare_at_price}</span>
                          )}
                        </div>
                        <div className="text-xs text-green-600 font-medium">✓ Free delivery</div>
                      </div>

                      <Button
                        size="sm"
                        className="bg-gradient-to-r from-primary to-cyan-600 hover:from-cyan-600 hover:to-primary text-white shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                        asChild
                      >
                        <Link href={`/accessories/${item.id}`}>
                          <ShoppingCart className="h-4 w-4 mr-2" />
                          Add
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
            className="border-2 border-amber-500 text-amber-500 hover:bg-amber-500 hover:text-white transition-all duration-300 px-8 py-3 text-lg font-semibold bg-transparent"
            asChild
          >
            <Link href="/accessories">
              <Sparkles className="mr-2 h-5 w-5" />
              View All Accessories
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}

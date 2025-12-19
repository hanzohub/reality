import Link from "next/link"
import { Search, TrendingUp, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { NavHeader } from "@/components/nav-header"
import { Footer } from "@/components/footer"
import { SearchBar } from "@/components/search-bar"
import { FeaturedProperties } from "@/components/featured-properties"
import { TestimonialsSection } from "@/components/testimonials-section"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <NavHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-primary/5 via-background to-accent/5 py-20 md:py-32">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight">
                Find Your Dream Home
              </h1>
              <p className="text-lg md:text-xl text-muted-foreground">
                Discover luxury properties, apartments, and homes across California's most desirable locations
              </p>

              <div className="pt-8">
                <SearchBar />
              </div>

              <div className="flex flex-wrap justify-center gap-4 pt-4 text-sm">
                <Link
                  href="/properties?type=sale"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Homes for Sale
                </Link>
                <span className="text-muted-foreground">•</span>
                <Link
                  href="/properties?type=rent"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Homes for Rent
                </Link>
                <span className="text-muted-foreground">•</span>
                <Link
                  href="/properties?propertyType=condo"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Condos
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Card>
                <CardContent className="pt-6 text-center space-y-4">
                  <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Search className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">Advanced Search</h3>
                  <p className="text-muted-foreground">
                    Filter by price, location, property type, and amenities to find exactly what you're looking for
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6 text-center space-y-4">
                  <div className="mx-auto w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                    <TrendingUp className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="text-xl font-semibold">Market Insights</h3>
                  <p className="text-muted-foreground">
                    Get real-time market data, trends, and analytics to make informed decisions
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6 text-center space-y-4">
                  <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Award className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold">Expert Agents</h3>
                  <p className="text-muted-foreground">
                    Work with experienced agents who understand your needs and local markets
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Featured Properties */}
        <section className="py-16 md:py-24">
          <div className="container">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-serif font-bold mb-2">Featured Properties</h2>
                <p className="text-muted-foreground">Handpicked homes just for you</p>
              </div>
              <Button asChild variant="outline">
                <Link href="/properties">View All</Link>
              </Button>
            </div>

            <FeaturedProperties />
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-serif font-bold mb-2">What Our Clients Say</h2>
              <p className="text-muted-foreground">Real experiences from real people</p>
            </div>

            <TestimonialsSection />
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="container text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold mb-4">Ready to Find Your Home?</h2>
            <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
              Join thousands of satisfied clients who found their dream properties with us
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/properties">Browse Properties</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
              >
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

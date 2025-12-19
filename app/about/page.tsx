import { Award, Users, Home, TrendingUp } from "lucide-react"
import { NavHeader } from "@/components/nav-header"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"

export default function AboutPage() {
  const stats = [
    { label: "Properties Sold", value: "500+", icon: Home },
    { label: "Happy Clients", value: "1,000+", icon: Users },
    { label: "Years Experience", value: "15+", icon: Award },
    { label: "Market Growth", value: "25%", icon: TrendingUp },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <NavHeader />

      <main className="flex-1">
        <div className="bg-gradient-to-br from-primary/5 via-background to-accent/5 border-b">
          <div className="container py-20 md:py-32">
            <div className="max-w-3xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4">About Premier Realty</h1>
              <p className="text-lg text-muted-foreground">
                Your trusted partner in finding the perfect home since 2010
              </p>
            </div>
          </div>
        </div>

        <div className="container py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
            {stats.map((stat) => (
              <Card key={stat.label}>
                <CardContent className="pt-6 text-center">
                  <stat.icon className="h-8 w-8 mx-auto mb-3 text-primary" />
                  <p className="text-3xl font-bold mb-1">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="max-w-4xl mx-auto space-y-12">
            <div>
              <h2 className="text-3xl font-serif font-bold mb-4">Our Story</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Founded in 2010, Premier Realty has grown from a small local agency to one of California's most trusted
                real estate firms. Our commitment to excellence and personalized service has helped thousands of
                families find their perfect homes.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We combine cutting-edge technology with personal touch, ensuring that every client receives the
                attention and expertise they deserve. Our team of experienced agents knows the local market inside and
                out, providing invaluable guidance throughout your real estate journey.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-serif font-bold mb-4">Our Mission</h2>
              <p className="text-muted-foreground leading-relaxed">
                To provide exceptional real estate services that exceed expectations, build lasting relationships, and
                help our clients achieve their property goals with confidence and ease.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-serif font-bold mb-4">Why Choose Us</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardContent className="pt-6">
                    <h3 className="font-semibold mb-2">Expert Knowledge</h3>
                    <p className="text-sm text-muted-foreground">
                      Our agents have deep knowledge of local markets and trends
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <h3 className="font-semibold mb-2">Personalized Service</h3>
                    <p className="text-sm text-muted-foreground">
                      We tailor our approach to meet your unique needs and preferences
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <h3 className="font-semibold mb-2">Technology Driven</h3>
                    <p className="text-sm text-muted-foreground">
                      Advanced tools and virtual tours for a modern home search experience
                    </p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6">
                    <h3 className="font-semibold mb-2">Proven Results</h3>
                    <p className="text-sm text-muted-foreground">
                      Track record of successful sales and satisfied clients
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

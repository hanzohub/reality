import { NavHeader } from "@/components/nav-header"
import { Footer } from "@/components/footer"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MortgageCalculator } from "@/components/mortgage-calculator"
import { RentCalculator } from "@/components/rent-calculator"

export default function CalculatorsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <NavHeader />

      <main className="flex-1">
        <div className="bg-muted/30 border-b">
          <div className="container py-12">
            <h1 className="text-3xl md:text-4xl font-serif font-bold mb-2">Financial Calculators</h1>
            <p className="text-muted-foreground">Plan your budget with our mortgage and rent calculators</p>
          </div>
        </div>

        <div className="container py-12">
          <Tabs defaultValue="mortgage" className="max-w-4xl mx-auto">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="mortgage">Mortgage Calculator</TabsTrigger>
              <TabsTrigger value="rent">Rent Affordability</TabsTrigger>
            </TabsList>

            <TabsContent value="mortgage" className="mt-6">
              <MortgageCalculator />
            </TabsContent>

            <TabsContent value="rent" className="mt-6">
              <RentCalculator />
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  )
}

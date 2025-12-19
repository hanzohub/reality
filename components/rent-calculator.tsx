"use client"

import { useState, useEffect } from "react"
import { DollarSign, TrendingUp, AlertCircle } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { Alert, AlertDescription } from "@/components/ui/alert"

export function RentCalculator() {
  const [monthlyIncome, setMonthlyIncome] = useState(5000)
  const [utilities, setUtilities] = useState(150)
  const [otherExpenses, setOtherExpenses] = useState(1000)

  const [maxRent, setMaxRent] = useState(0)
  const [recommendedRent, setRecommendedRent] = useState(0)
  const [remainingBudget, setRemainingBudget] = useState(0)

  useEffect(() => {
    calculateRent()
  }, [monthlyIncome, utilities, otherExpenses])

  const calculateRent = () => {
    // 30% rule for max rent
    const max = monthlyIncome * 0.3
    // 28% rule for recommended rent
    const recommended = monthlyIncome * 0.28
    const remaining = monthlyIncome - recommended - utilities - otherExpenses

    setMaxRent(max)
    setRecommendedRent(recommended)
    setRemainingBudget(remaining)
  }

  const rentPercentage = monthlyIncome > 0 ? ((recommendedRent / monthlyIncome) * 100).toFixed(0) : 0
  const isHealthy = remainingBudget > 0

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Income & Expenses</CardTitle>
          <CardDescription>Enter your monthly financial information</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="monthlyIncome">Monthly Income (after tax)</Label>
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-muted-foreground" />
                <Input
                  id="monthlyIncome"
                  type="number"
                  value={monthlyIncome}
                  onChange={(e) => setMonthlyIncome(Number.parseFloat(e.target.value) || 0)}
                  className="w-32 text-right"
                />
              </div>
            </div>
            <Slider
              value={[monthlyIncome]}
              onValueChange={([value]) => setMonthlyIncome(value)}
              min={1000}
              max={20000}
              step={100}
              className="w-full"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="utilities">Utilities (electric, gas, water, internet)</Label>
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-muted-foreground" />
                <Input
                  id="utilities"
                  type="number"
                  value={utilities}
                  onChange={(e) => setUtilities(Number.parseFloat(e.target.value) || 0)}
                  className="w-32 text-right"
                />
              </div>
            </div>
            <Slider
              value={[utilities]}
              onValueChange={([value]) => setUtilities(value)}
              min={0}
              max={500}
              step={10}
              className="w-full"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="otherExpenses">Other Monthly Expenses</Label>
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-muted-foreground" />
                <Input
                  id="otherExpenses"
                  type="number"
                  value={otherExpenses}
                  onChange={(e) => setOtherExpenses(Number.parseFloat(e.target.value) || 0)}
                  className="w-32 text-right"
                />
              </div>
            </div>
            <Slider
              value={[otherExpenses]}
              onValueChange={([value]) => setOtherExpenses(value)}
              min={0}
              max={5000}
              step={50}
              className="w-full"
            />
            <p className="text-xs text-muted-foreground">Include food, transportation, insurance, debt, etc.</p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Affordability Analysis</CardTitle>
          <CardDescription>Based on the 30% rule</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center py-8 border-b">
            <p className="text-sm text-muted-foreground mb-2">Recommended Monthly Rent</p>
            <p className="text-5xl font-bold text-primary">${recommendedRent.toFixed(0)}</p>
            <p className="text-sm text-muted-foreground mt-2">{rentPercentage}% of income</p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <TrendingUp className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="font-medium">Maximum Rent</p>
                  <p className="text-sm text-muted-foreground">${maxRent.toFixed(0)} (30% rule)</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <DollarSign className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">Remaining Budget</p>
                  <p className={`text-sm ${isHealthy ? "text-green-600 dark:text-green-400" : "text-destructive"}`}>
                    ${remainingBudget.toFixed(0)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {!isHealthy && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                Your expenses exceed your income. Consider reducing costs or increasing income to maintain a healthy
                budget.
              </AlertDescription>
            </Alert>
          )}

          <div className="pt-4 border-t space-y-2">
            <h4 className="font-medium text-sm">Budget Breakdown</h4>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Rent (28%)</span>
                <span>${recommendedRent.toFixed(0)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Utilities</span>
                <span>${utilities.toFixed(0)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Other Expenses</span>
                <span>${otherExpenses.toFixed(0)}</span>
              </div>
              <div className="flex justify-between font-medium pt-2 border-t">
                <span>Remaining</span>
                <span className={isHealthy ? "text-green-600 dark:text-green-400" : "text-destructive"}>
                  ${remainingBudget.toFixed(0)}
                </span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t text-xs text-muted-foreground">
            <p>
              * Financial experts recommend spending no more than 28-30% of your gross monthly income on rent. This
              calculator uses 28% for recommendations.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

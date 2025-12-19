"use client"

import { useState, useEffect } from "react"
import { DollarSign, Percent, Calendar, TrendingUp } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"

export function MortgageCalculator() {
  const [homePrice, setHomePrice] = useState(500000)
  const [downPayment, setDownPayment] = useState(100000)
  const [interestRate, setInterestRate] = useState(6.5)
  const [loanTerm, setLoanTerm] = useState(30)

  const [monthlyPayment, setMonthlyPayment] = useState(0)
  const [totalPayment, setTotalPayment] = useState(0)
  const [totalInterest, setTotalInterest] = useState(0)

  useEffect(() => {
    calculateMortgage()
  }, [homePrice, downPayment, interestRate, loanTerm])

  const calculateMortgage = () => {
    const principal = homePrice - downPayment
    const monthlyRate = interestRate / 100 / 12
    const numberOfPayments = loanTerm * 12

    if (principal <= 0 || monthlyRate <= 0) {
      setMonthlyPayment(0)
      setTotalPayment(0)
      setTotalInterest(0)
      return
    }

    const monthly =
      (principal * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments))) /
      (Math.pow(1 + monthlyRate, numberOfPayments) - 1)

    const total = monthly * numberOfPayments
    const interest = total - principal

    setMonthlyPayment(monthly)
    setTotalPayment(total)
    setTotalInterest(interest)
  }

  const downPaymentPercent = homePrice > 0 ? ((downPayment / homePrice) * 100).toFixed(1) : 0

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card>
        <CardHeader>
          <CardTitle>Loan Details</CardTitle>
          <CardDescription>Adjust the values to calculate your mortgage</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="homePrice">Home Price</Label>
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-muted-foreground" />
                <Input
                  id="homePrice"
                  type="number"
                  value={homePrice}
                  onChange={(e) => setHomePrice(Number.parseFloat(e.target.value) || 0)}
                  className="w-32 text-right"
                />
              </div>
            </div>
            <Slider
              value={[homePrice]}
              onValueChange={([value]) => setHomePrice(value)}
              min={50000}
              max={2000000}
              step={10000}
              className="w-full"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="downPayment">
                Down Payment <span className="text-muted-foreground text-sm">({downPaymentPercent}%)</span>
              </Label>
              <div className="flex items-center gap-2">
                <DollarSign className="h-4 w-4 text-muted-foreground" />
                <Input
                  id="downPayment"
                  type="number"
                  value={downPayment}
                  onChange={(e) => setDownPayment(Number.parseFloat(e.target.value) || 0)}
                  className="w-32 text-right"
                />
              </div>
            </div>
            <Slider
              value={[downPayment]}
              onValueChange={([value]) => setDownPayment(value)}
              min={0}
              max={homePrice}
              step={5000}
              className="w-full"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="interestRate">Interest Rate</Label>
              <div className="flex items-center gap-2">
                <Percent className="h-4 w-4 text-muted-foreground" />
                <Input
                  id="interestRate"
                  type="number"
                  step="0.1"
                  value={interestRate}
                  onChange={(e) => setInterestRate(Number.parseFloat(e.target.value) || 0)}
                  className="w-24 text-right"
                />
              </div>
            </div>
            <Slider
              value={[interestRate]}
              onValueChange={([value]) => setInterestRate(value)}
              min={2}
              max={12}
              step={0.1}
              className="w-full"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="loanTerm">Loan Term (years)</Label>
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <Input
                  id="loanTerm"
                  type="number"
                  value={loanTerm}
                  onChange={(e) => setLoanTerm(Number.parseInt(e.target.value) || 0)}
                  className="w-20 text-right"
                />
              </div>
            </div>
            <Slider
              value={[loanTerm]}
              onValueChange={([value]) => setLoanTerm(value)}
              min={5}
              max={30}
              step={1}
              className="w-full"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Monthly Payment Breakdown</CardTitle>
          <CardDescription>Your estimated mortgage costs</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-center py-8 border-b">
            <p className="text-sm text-muted-foreground mb-2">Monthly Payment</p>
            <p className="text-5xl font-bold text-primary">${monthlyPayment.toFixed(0)}</p>
            <p className="text-sm text-muted-foreground mt-2">per month</p>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <DollarSign className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium">Loan Amount</p>
                  <p className="text-sm text-muted-foreground">${(homePrice - downPayment).toLocaleString()}</p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center">
                  <TrendingUp className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <p className="font-medium">Total Interest</p>
                  <p className="text-sm text-muted-foreground">
                    ${totalInterest.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-chart-3/10 flex items-center justify-center">
                  <Calendar className="h-5 w-5 text-chart-3" />
                </div>
                <div>
                  <p className="font-medium">Total Payment</p>
                  <p className="text-sm text-muted-foreground">
                    ${totalPayment.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t text-xs text-muted-foreground">
            <p>
              * This calculator provides estimates only. Actual payments may vary based on taxes, insurance, and other
              factors.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

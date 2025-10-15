"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function CodeLogicPage() {
  const [submitted, setSubmitted] = useState(false)
  const [loc, setLoc] = useState<string>("")
  const [fp, setFp] = useState<string>("")
  const [modularity, setModularity] = useState("")
  const [businessRules, setBusinessRules] = useState("")
  const [monolith, setMonolith] = useState("")
  const [deprecated, setDeprecated] = useState("")
  const [docs, setDocs] = useState("")

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const payload = { loc, fp, modularity, businessRules, monolith, deprecated, docs }
    try {
      localStorage.setItem("maa:code", JSON.stringify(payload))
    } catch {}
    setSubmitted(true)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>3. Code & Logic Complexity</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-6">
            Focus: Assess how difficult it is to refactor or re-engineer existing code.
          </p>

          <form onSubmit={onSubmit} className="space-y-5">
            <div className="grid gap-2">
              <Label htmlFor="loc">Lines of code</Label>
              <Input
                id="loc"
                type="number"
                inputMode="numeric"
                value={loc}
                onChange={(e) => setLoc(e.target.value)}
                placeholder="e.g., 250000"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="fp">Function points</Label>
              <Input
                id="fp"
                type="number"
                inputMode="numeric"
                value={fp}
                onChange={(e) => setFp(e.target.value)}
                placeholder="e.g., 1200"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="modularity">Code modularity and reuse patterns</Label>
              <Textarea id="modularity" value={modularity} onChange={(e) => setModularity(e.target.value)} rows={3} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="businessRules">Embedded business rules (hard-coded logic)</Label>
              <Textarea
                id="businessRules"
                value={businessRules}
                onChange={(e) => setBusinessRules(e.target.value)}
                rows={3}
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="monolith">Interlinked dependencies / monolithic structures</Label>
              <Textarea id="monolith" value={monolith} onChange={(e) => setMonolith(e.target.value)} rows={3} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="deprecated">Use of deprecated libraries or languages</Label>
              <Textarea id="deprecated" value={deprecated} onChange={(e) => setDeprecated(e.target.value)} rows={3} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="docs">Availability of documentation and comments</Label>
              <Textarea id="docs" value={docs} onChange={(e) => setDocs(e.target.value)} rows={3} />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <Button type="submit" className="cursor-pointer">Submit</Button>
              <Link href="/assessment/security">
                <Button type="button" className="cursor-pointer" variant="secondary" disabled={!submitted}>
                  Next
                </Button>
              </Link>
            </div>
          </form>
        </CardContent>
      </Card>

      {submitted && (
        <Card>
          <CardHeader>
            <CardTitle>Output</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="text-left">
                  <tr className="border-b border-border">
                    <th className="py-2 pr-4">Phase</th>
                    <th className="py-2 pr-4">Duration (weeks)</th>
                    <th className="py-2 pr-4">Effort (person-weeks)</th>
                    <th className="py-2 pr-4">Primary roles</th>
                    <th className="py-2">Remarks</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border">
                    <td className="py-2 pr-4">Refactoring efforts</td>
                    <td className="py-2 pr-4">2</td>
                    <td className="py-2 pr-4">8</td>
                    <td className="py-2 pr-4">Architect, Data Engineer</td>
                    <td className="py-2">Core logic isolation</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="py-2 pr-4">Modularity & Reuse</td>
                    <td className="py-2 pr-4">4</td>
                    <td className="py-2 pr-4">16</td>
                    <td className="py-2 pr-4">Senior Dev, TL</td>
                    <td className="py-2">Componentization</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">Testing & Hardening</td>
                    <td className="py-2 pr-4">6</td>
                    <td className="py-2 pr-4">24</td>
                    <td className="py-2 pr-4">QA, SDET</td>
                    <td className="py-2">Regression coverage</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="pt-2 text-sm">
              <div>
                Total Estimated Effort: <span className="font-medium">48 Person-Weeks</span>
              </div>
              <div>
                Estimated Duration: <span className="font-medium">12 Weeks</span> (including dependencies)
              </div>
              <div>
                Indicative Cost: <span className="font-medium">USD 118,000</span>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

"use client"

import type React from "react"

import { useMemo, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Stars } from "@/components/stars"

export default function ApplicationsSystemsPage() {
  const [submitted, setSubmitted] = useState(false)
  const [numApps, setNumApps] = useState<string>("")
  const [integrations, setIntegrations] = useState("")
  const [techStack, setTechStack] = useState("")
  const [versionCompat, setVersionCompat] = useState("")
  const [deployment, setDeployment] = useState<string>("")

  const rating = useMemo(() => {
    const n = Number.parseInt(numApps || "0", 10)
    let r = 2
    if (n >= 50) r = 5
    else if (n >= 25) r = 4
    else if (n >= 10) r = 3
    if (deployment === "Mainframe" || deployment === "Proprietary") r = Math.max(r, 4)
    return Math.min(5, Math.max(1, r))
  }, [numApps, deployment])

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const payload = { numApps, integrations, techStack, versionCompat, deployment }
    try {
      localStorage.setItem("maa:applications", JSON.stringify(payload))
    } catch {}
    setSubmitted(true)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>1. Application & System Landscape</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-6">
            Focus: Understand the breadth and complexity of what’s being migrated.
          </p>
          <form onSubmit={onSubmit} className="space-y-5">
            <div className="grid gap-2">
              <Label htmlFor="numApps">Number of applications / modules</Label>
              <Input
                id="numApps"
                type="number"
                inputMode="numeric"
                value={numApps}
                onChange={(e) => setNumApps(e.target.value)}
                placeholder="e.g., 37"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="integrations">Integration points and dependencies</Label>
              <Textarea
                id="integrations"
                value={integrations}
                onChange={(e) => setIntegrations(e.target.value)}
                placeholder="APIs, message queues, file transfers, etc."
                rows={4}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="techStack">Underlying technology stack</Label>
              <Textarea
                id="techStack"
                value={techStack}
                onChange={(e) => setTechStack(e.target.value)}
                placeholder="Languages, frameworks, OS, middleware"
                rows={3}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="versionCompat">Version and vendor compatibility</Label>
              <Textarea
                id="versionCompat"
                value={versionCompat}
                onChange={(e) => setVersionCompat(e.target.value)}
                placeholder="List any old or deprecated tech and constraints"
                rows={3}
              />
            </div>

            <div className="grid gap-2">
              <Label>Deployment model</Label>
              <Select value={deployment} onValueChange={setDeployment}>
                <SelectTrigger aria-label="Deployment model">
                  <SelectValue placeholder="Select deployment model" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="On-Prem">On-Prem</SelectItem>
                  <SelectItem value="VM">VM</SelectItem>
                  <SelectItem value="Hybrid">Hybrid</SelectItem>
                  <SelectItem value="Mainframe">Mainframe</SelectItem>
                  <SelectItem value="Proprietary">Proprietary</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <Button type="submit" className="cursor-pointer">Submit</Button>
              <Link href="/assessment/database">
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
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-sm">Migration complexity rating</span>
              <Stars value={rating} />
            </div>
            <div>
              <div className="text-sm font-medium mb-1">Explanation</div>
              <p className="text-sm text-muted-foreground">
                Estimated complexity based on application count, integration breadth, and deployment model. Increase in
                legacy or proprietary platforms raises complexity due to refactoring and tooling gaps.
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

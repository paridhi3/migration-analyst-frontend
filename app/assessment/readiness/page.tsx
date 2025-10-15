"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function HumanOrgReadinessPage() {
  const [submitted, setSubmitted] = useState(false)
  const [smes, setSmes] = useState("")
  const [training, setTraining] = useState("")
  const [alignment, setAlignment] = useState("")
  const [transition, setTransition] = useState("")
  const [automation, setAutomation] = useState("")

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const payload = { smes, training, alignment, transition, automation }
    try {
      localStorage.setItem("maa:readiness", JSON.stringify(payload))
    } catch {}
    setSubmitted(true)
  }

  function downloadReport() {
    const keys = ["maa:applications", "maa:database", "maa:code", "maa:security", "maa:readiness"]
    const data: Record<string, unknown> = {}
    for (const k of keys) {
      try {
        const raw = localStorage.getItem(k)
        if (raw) data[k] = JSON.parse(raw)
      } catch {}
    }
    const blob = new Blob(
      [
        JSON.stringify(
          { title: "Migration Analyst Report (UI Demo)", generatedAt: new Date().toISOString(), data },
          null,
          2,
        ),
      ],
      { type: "application/json" },
    )
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "migration-analyst-report.json"
    document.body.appendChild(a)
    a.click()
    a.remove()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>5. Human & Organizational Readiness</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-6">Focus: Evaluate people, process, and change impact.</p>

          <form onSubmit={onSubmit} className="space-y-5">
            <div className="grid gap-2">
              <Label htmlFor="smes">Availability of SMEs / developers familiar with legacy system</Label>
              <Textarea id="smes" value={smes} onChange={(e) => setSmes(e.target.value)} rows={3} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="training">Training needs for new platform</Label>
              <Textarea id="training" value={training} onChange={(e) => setTraining(e.target.value)} rows={3} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="alignment">Cross-functional alignment (business, IT, operations)</Label>
              <Textarea id="alignment" value={alignment} onChange={(e) => setAlignment(e.target.value)} rows={3} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="transition">Transition and support planning</Label>
              <Textarea id="transition" value={transition} onChange={(e) => setTransition(e.target.value)} rows={3} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="automation">Automation readiness (CI/CD, scripts, monitoring)</Label>
              <Textarea id="automation" value={automation} onChange={(e) => setAutomation(e.target.value)} rows={3} />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <Button type="submit" className="cursor-pointer">Submit</Button>
              <Link href="/">
                <Button type="button" className="cursor-pointer" variant="secondary" disabled={!submitted}>
                  Finish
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
          <CardContent className="space-y-5">
            <div>
              <div className="text-sm font-medium mb-1">Change management scope – Agent response</div>
              <p className="text-sm text-muted-foreground">
                Plan stakeholder communication, training, and phased enablement. Align release cadence to operational
                windows.
              </p>
            </div>

            <div className="overflow-x-auto">
              <div className="text-sm font-medium mb-2">Environment setup effort – Agent response</div>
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
                    <td className="py-2 pr-4">Environment setup efforts</td>
                    <td className="py-2 pr-4">2</td>
                    <td className="py-2 pr-4">8</td>
                    <td className="py-2 pr-4">Architect, DevOps</td>
                    <td className="py-2">Baseline infra & tooling</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">Operational Readiness</td>
                    <td className="py-2 pr-4">2</td>
                    <td className="py-2 pr-4">6</td>
                    <td className="py-2 pr-4">SRE, Support</td>
                    <td className="py-2">Runbooks & monitoring</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="text-sm">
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

            <div>
              <div className="text-sm font-medium mb-1">Tooling and automation plan – Agent response</div>
              <p className="text-sm text-muted-foreground">
                Establish CI/CD, IaC templates, automated testing, and observability. Enforce guardrails via
                policy-as-code.
              </p>
            </div>

            <div className="pt-2">
              <Button onClick={downloadReport}>Download Migration Analyst Report</Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

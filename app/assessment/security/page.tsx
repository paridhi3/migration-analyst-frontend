"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function SecurityCompliancePage() {
  const [submitted, setSubmitted] = useState(false)
  const [pii, setPii] = useState("")
  const [encryption, setEncryption] = useState("")
  const [regs, setRegs] = useState("")
  const [access, setAccess] = useState("")
  const [audit, setAudit] = useState("")

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const payload = { pii, encryption, regs, access, audit }
    try {
      localStorage.setItem("maa:security", JSON.stringify(payload))
    } catch {}
    setSubmitted(true)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>4. Security & Compliance</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-6">Focus: Identify sensitive data and related obligations.</p>

          <form onSubmit={onSubmit} className="space-y-5">
            <div className="grid gap-2">
              <Label htmlFor="pii">Presence of PII/PHI or financial data</Label>
              <Textarea id="pii" value={pii} onChange={(e) => setPii(e.target.value)} rows={3} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="encryption">Encryption / masking requirements</Label>
              <Textarea id="encryption" value={encryption} onChange={(e) => setEncryption(e.target.value)} rows={3} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="regs">Regulatory mandates (GDPR, HIPAA, SOX, RBI, etc.)</Label>
              <Textarea id="regs" value={regs} onChange={(e) => setRegs(e.target.value)} rows={3} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="access">Access control and authentication mechanisms</Label>
              <Textarea id="access" value={access} onChange={(e) => setAccess(e.target.value)} rows={3} />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="audit">Audit and logging frameworks</Label>
              <Textarea id="audit" value={audit} onChange={(e) => setAudit(e.target.value)} rows={3} />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <Button type="submit" className="cursor-pointer">Submit</Button>
              <Link href="/assessment/readiness">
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
                    <td className="py-2 pr-4">Security & Compliance efforts</td>
                    <td className="py-2 pr-4">2</td>
                    <td className="py-2 pr-4">8</td>
                    <td className="py-2 pr-4">Security Architect, Engineer</td>
                    <td className="py-2">Controls mapping</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">Policy & Audit Enablement</td>
                    <td className="py-2 pr-4">3</td>
                    <td className="py-2 pr-4">10</td>
                    <td className="py-2 pr-4">GRC, Auditor</td>
                    <td className="py-2">Logging, evidence trails</td>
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

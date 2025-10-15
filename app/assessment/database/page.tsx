"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

export default function DatabaseDataPage() {
  const [submitted, setSubmitted] = useState(false)
  const [dbTypeVersion, setDbTypeVersion] = useState("")
  const [schemaObjects, setSchemaObjects] = useState<string>("")
  const [dataVolumeGrowth, setDataVolumeGrowth] = useState("")
  const [dataQualityIssues, setDataQualityIssues] = useState("")
  const [archivalPartitioning, setArchivalPartitioning] = useState("")
  const [referenceData, setReferenceData] = useState("")
  const [modelComplexity, setModelComplexity] = useState("")

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const payload = {
      dbTypeVersion,
      schemaObjects,
      dataVolumeGrowth,
      dataQualityIssues,
      archivalPartitioning,
      referenceData,
      modelComplexity,
    }
    try {
      localStorage.setItem("maa:database", JSON.stringify(payload))
    } catch {}
    setSubmitted(true)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>2. Database & Data Architecture</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-6">Focus: Evaluate the structure, volume, and data quality.</p>

          <form onSubmit={onSubmit} className="space-y-5">
            <div className="grid gap-2">
              <Label htmlFor="dbTypeVersion">Database type and version</Label>
              <Input
                id="dbTypeVersion"
                value={dbTypeVersion}
                onChange={(e) => setDbTypeVersion(e.target.value)}
                placeholder="e.g., Oracle 11g, DB2, SQL Server 2008"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="schemaObjects">Number of database objects</Label>
              <Input
                id="schemaObjects"
                type="number"
                inputMode="numeric"
                value={schemaObjects}
                onChange={(e) => setSchemaObjects(e.target.value)}
                placeholder="Tables / Views / Procedures / Triggers"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="dataVolumeGrowth">Data volume and growth rate</Label>
              <Textarea
                id="dataVolumeGrowth"
                value={dataVolumeGrowth}
                onChange={(e) => setDataVolumeGrowth(e.target.value)}
                placeholder="Mention details about data volume and growth rate"
                rows={3}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="dataQualityIssues">Data quality / consistency issues</Label>
              <Textarea
                id="dataQualityIssues"
                value={dataQualityIssues}
                onChange={(e) => setDataQualityIssues(e.target.value)}
                placeholder="Mention details about data quality and consistency issues"
                rows={3}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="archivalPartitioning">Archival / partitioning / historical</Label>
              <Textarea
                id="archivalPartitioning"
                value={archivalPartitioning}
                onChange={(e) => setArchivalPartitioning(e.target.value)}
                placeholder="Mention details about archival, partitioning or historical data handling"
                rows={3}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="referenceData">Reference data and lookup logic</Label>
              <Textarea
                id="referenceData"
                value={referenceData}
                onChange={(e) => setReferenceData(e.target.value)}
                placeholder="Mention details about reference data and lookup logic"
                rows={3}
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="modelComplexity">Data model complexity</Label>
              <Textarea
                id="modelComplexity"
                value={modelComplexity}
                onChange={(e) => setModelComplexity(e.target.value)}
                placeholder="Joins, constraints, dependencies"
                rows={3}
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <Button type="submit" className="cursor-pointer">Submit</Button>
              <Link href="/assessment/code">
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
                    <td className="py-2 pr-4">Assessment & Discovery</td>
                    <td className="py-2 pr-4">2</td>
                    <td className="py-2 pr-4">6</td>
                    <td className="py-2 pr-4">Architect, DBA</td>
                    <td className="py-2">Schema & volume profiling</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="py-2 pr-4">Schema Conversion</td>
                    <td className="py-2 pr-4">3</td>
                    <td className="py-2 pr-4">12</td>
                    <td className="py-2 pr-4">DBA, Data Engineer</td>
                    <td className="py-2">DDL generation / adjustments</td>
                  </tr>
                  <tr className="border-b border-border">
                    <td className="py-2 pr-4">Data Migration</td>
                    <td className="py-2 pr-4">4</td>
                    <td className="py-2 pr-4">20</td>
                    <td className="py-2 pr-4">Data Engineer</td>
                    <td className="py-2">Batch + CDC pipelines</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4">Validation & Reconciliation</td>
                    <td className="py-2 pr-4">3</td>
                    <td className="py-2 pr-4">10</td>
                    <td className="py-2 pr-4">QA, Data Analyst</td>
                    <td className="py-2">Sampling & controls</td>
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

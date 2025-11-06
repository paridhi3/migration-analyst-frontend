"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { Stars } from "@/components/stars"
import { getComplexityColor, SelectOption } from "../../../lib/utils"
import { submitHumanOrganizationalReadiness } from "../../../lib/api"

import dynamic from "next/dynamic";
const Select = dynamic(() => import("react-select"), { ssr: false });

export default function HumanOrgReadinessPage() {
  const [submitted, setSubmitted] = useState(false)
  const [smes, setSmes] = useState<string>("")
  const [training, setTraining] = useState<string[]>([]);
  const [alignment, setAlignment] = useState<string>("")
  const [transition, setTransition] = useState<string>("")
  const [automation, setAutomation] = useState<string>("")

  const [apiResponse, setApiResponse] = useState<any>(null);

  const smesOptions = ["Fully Available", "Partially Available", "Not Available"].map((option) => ({ value: option, label: option }));
  const trainingOptions = [
    "Cloud Platform (AWS/Azure/GCP)",
    "Database (Snowflake/Postgres)",
    "DevOps Tools",
    "Security/Compliance",
    "None"
  ].map((option) => ({ value: option, label: option }));
  const alignmentOptions = ["Strong", "Moderate", "Weak"].map((option) => ({ value: option, label: option }));
  const transitionOptions = ["Defined Plan", "In Progress", "Not Started"].map((option) => ({ value: option, label: option }));
  const automationOptions = ["High", "Medium", "Low"].map((option) => ({ value: option, label: option }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const payload = {
      sme: smes,
      training: training,
      cross: alignment,
      transition: transition,
      automation: automation,
    }

    console.log("Payload: ", payload);

    try {
      const res = await submitHumanOrganizationalReadiness(payload);
      setApiResponse(res.data);

      // Log the API response if successful
      console.log("API Response:", res.data);
      sessionStorage.setItem("maa:readiness", JSON.stringify(res.data));
      console.log("maa:readiness from /readiness: ", sessionStorage.getItem("maa:readiness"));
    } catch (e: any) {
      console.log("Error:", e); // Log any errors from the API call
    }
    setSubmitted(true)
  }

  // function downloadReport() {
  //   const keys = ["maa:applications", "maa:database", "maa:code", "maa:security", "maa:readiness"]
  //   const data: Record<string, unknown> = {}
  //   for (const k of keys) {
  //     try {
  //       const raw = localStorage.getItem(k)
  //       if (raw) data[k] = JSON.parse(raw)
  //     } catch { }
  //   }
  //   const blob = new Blob(
  //     [
  //       JSON.stringify(
  //         { title: "Migration Analyst Report (UI Demo)", generatedAt: new Date().toISOString(), data },
  //         null,
  //         2,
  //       ),
  //     ],
  //     { type: "application/json" },
  //   )
  //   const url = URL.createObjectURL(blob)
  //   const a = document.createElement("a")
  //   a.href = url
  //   a.download = "migration-analyst-report.json"
  //   document.body.appendChild(a)
  //   a.click()
  //   a.remove()
  //   URL.revokeObjectURL(url)
  // }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-1">
            <span className="flex justify-center items-center w-6 h-6 bg-blue-800 text-white rounded-full mr-3 font-bold">5</span>
            Human & Organizational Readiness
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-6">Focus: Evaluate people, process, and change impact.</p>

          <form onSubmit={onSubmit} className="space-y-5">
            <div className="grid gap-2">
              <Label htmlFor="smes">Availability of SMEs / Developers familiar with Legacy System</Label>
              <Select
                options={smesOptions}
                value={smesOptions.find(option => option.value === smes) || null}
                onChange={(selected) => setSmes((selected as SelectOption | null)?.value || "")}
                placeholder="Select SME Availability"
                className="text-sm"
                classNamePrefix="react-select"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="training">Training Needs for New Platform</Label>
              <Select
                options={trainingOptions}
                value={trainingOptions.filter(option => training.includes(option.value))}
                onChange={(selected) => setTraining((selected as SelectOption[]).map(opt => opt.value) || [])}
                isMulti
                placeholder="Select Training Needs"
                className="text-sm"
                classNamePrefix="react-select"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="alignment">Cross-functional Alignment (Business, IT, Operations)</Label>
              <Select
                options={alignmentOptions}
                value={alignmentOptions.find(option => option.value === alignment) || null}
                onChange={(selected) => setAlignment((selected as SelectOption | null)?.value || "")}
                placeholder="Select Alignment Level"
                className="text-sm"
                classNamePrefix="react-select"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="transition">Transition and Support Planning</Label>
              <Select
                options={transitionOptions}
                value={transitionOptions.find(option => option.value === transition) || null}
                onChange={(selected) => setTransition((selected as SelectOption | null)?.value || "")}
                placeholder="Select Transition Status"
                className="text-sm"
                classNamePrefix="react-select"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="automation">Automation Readiness (CI/CD, Scripts, Monitoring)</Label>
              <Select
                options={automationOptions}
                value={automationOptions.find(option => option.value === automation) || null}
                onChange={(selected) => setAutomation((selected as SelectOption | null)?.value || "")}
                placeholder="Select Automation Readiness"
                className="text-sm"
                classNamePrefix="react-select"
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <Button type="submit" className="cursor-pointer">Submit</Button>
              <Link href="/assessment/report">
                <Button type="button" className="cursor-pointer" variant="secondary" disabled={!submitted}>
                  Generate Migration Report
                </Button>
              </Link>
            </div>
          </form>

        </CardContent>
      </Card>

      {/* --- Output Card --- */}
      {submitted && apiResponse && (
        <div className="flex justify-center w-full mt-6">
          <Card className="w-full shadow-md border border-border/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-semibold">Migration Assessment Output</CardTitle>
              <p className="text-sm text-muted-foreground">
                Summary of migration complexity, effort, and estimated resources.
              </p>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* --- Rating Section --- */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold">Migration Complexity Rating</span>
                  <Stars value={apiResponse["stars"]} />
                </div>

                <div className="flex items-center gap-1 text-sm">
                  <div className="font-semibold">Effort Level</div>
                  <span
                    className={`px-2 py-1 rounded-md font-semibold uppercase ${getComplexityColor(
                      apiResponse.effort_level
                    )}`}
                  >
                    {apiResponse.effort_level}
                  </span>
                </div>
              </div>

              <Separator className="my-6 bg-gray-300 h-[2px] rounded-full" />

              {/* --- Table Section --- */}
              <h4 className="text-sm font-semibold mb-3 bg-blue-100 text-blue-900 px-3 py-1.5 rounded-md w-fit">
                Effort and Resource Estimation
              </h4>
              <div className="overflow-x-auto rounded-md border border-gray-300">
                <table className="w-full text-sm">
                  <thead className="bg-gray-200 text-left font-bold tracking-wider">
                    <tr className="border-b border-blue-200">
                      <th className="py-3 px-4">Phase</th>
                      <th className="py-3 px-4">Duration (weeks)</th>
                      <th className="py-3 px-4">Effort (person-weeks)</th>
                      <th className="py-3 px-4">Primary Roles</th>
                      <th className="py-3 px-4">Remarks</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t border-blue-100 odd:bg-white even:bg-gray-50 hover:bg-gray-100 transition-colors">
                      <td className="py-2 px-4">{apiResponse.table.Phase}</td>
                      <td className="py-2 px-4">{apiResponse.table["Duration (Weeks)"]}</td>
                      <td className="py-2 px-4">{apiResponse.table["Effort (Person-Weeks)"]}</td>
                      <td className="py-2 px-4">{apiResponse.table["Primary Roles"]}</td>
                      <td className="py-2 px-4">{apiResponse.table["Remarks"]}</td>
                    </tr>
                  </tbody>

                </table>
              </div>

              <Separator className="my-6 bg-gray-300 h-[2px] rounded-full" />

              {/* --- Summary Section --- */}
              <div>
                <h4 className="text-sm font-semibold mb-3 bg-blue-100 text-blue-900 px-3 py-1.5 rounded-md w-fit">
                  Summary
                </h4>
                <div className="grid sm:grid-cols-3 gap-3 text-sm bg-muted/10 p-3 rounded-md">
                  <div>
                    <div className="font-semibold">Total Effort</div>
                    <div className="text-muted-foreground">
                      {apiResponse.summary["Total Estimated Effort"]}
                    </div>
                  </div>
                  <div>
                    <div className="font-semibold">Duration</div>
                    <div className="text-muted-foreground">
                      {apiResponse.summary["Estimated Duration"]}
                    </div>
                  </div>
                  <div>
                    <div className="font-semibold">Indicative Cost</div>
                    <div className="text-muted-foreground">
                      {apiResponse.summary["Indicative Cost"]}
                    </div>
                  </div>
                </div>
              </div>

              <Separator className="my-6 bg-gray-300 h-[2px] rounded-full" />

              {/* --- Explanation Section --- */}
              <div>
                <h4 className="text-sm font-semibold mb-3 bg-blue-100 text-blue-900 px-3 py-1.5 rounded-md w-fit">
                  Explanation
                </h4>
                <p className="text-sm leading-relaxed">{apiResponse.description}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}

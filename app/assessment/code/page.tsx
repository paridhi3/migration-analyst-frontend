"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Separator } from "@/components/ui/separator"
import { Stars } from "@/components/stars"
import { getComplexityColor, SelectOption } from "../../../lib/utils"
import { submitCodeLogicComplexity } from "../../../lib/api"

import dynamic from "next/dynamic";
const Select = dynamic(() => import("react-select"), { ssr: false });

export default function CodeLogicPage() {
  const [submitted, setSubmitted] = useState(false)
  const [loc, setLoc] = useState<string>("")
  const [fp, setFp] = useState<string>("")
  const [modularity, setModularity] = useState<string>("")
  const [businessRules, setBusinessRules] = useState<string>("")
  const [monolith, setMonolith] = useState<string>("")
  const [deprecated, setDeprecated] = useState<string[]>([]);
  const [docs, setDocs] = useState<string>("")

  const [apiResponse, setApiResponse] = useState<any>(null);

  const locOptions = ["<10K LOC", "10K–50K", "50K–200K", ">200K", "Unknown"].map((option) => ({ value: option, label: option }));
  const modularityOptions = ["Highly Modular", "Partially Modular", "Monolithic", "Unknown"].map((option) => ({ value: option, label: option }));
  const businessRulesOptions = ["Low (config-driven)", "Moderate", "High (tightly coupled)"].map((option) => ({ value: option, label: option }));
  const monolithOptions = ["Low Coupling", "Medium Coupling", "High Coupling"].map((option) => ({ value: option, label: option }));
  const deprecatedOptions = [
    "Java 6/7",
    ".NET Framework 3.x",
    "Python 2.x",
    "COBOL",
    "VB6",
    "Oracle Forms 6i",
    "Others (Text Input)"
  ].map((option) => ({ value: option, label: option }));
  const docsOptions = ["Well-documented", "Partially documented", "Poor / None"].map((option) => ({ value: option, label: option }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const payload = {
      code_lines: loc,
      func_points: fp,
      modularity: modularity,
      business_rules: businessRules,
      interlinked_dependencies: monolith,
      deprecated_libraries: deprecated,
      docs: docs,
    }

    console.log("Payload: ", payload);

    try {
      const res = await submitCodeLogicComplexity(payload);
      setApiResponse(res.data);

      // Log the API response if successful
      console.log("API Response:", res.data);
      sessionStorage.setItem("maa:code", JSON.stringify(res.data));
      console.log("maa:code from /code: ", sessionStorage.getItem("maa:code"));
    } catch (e: any) {
      console.log("Error:", e); // Log any errors from the API call
    }
    setSubmitted(true)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-1">
            <span className="flex justify-center items-center w-6 h-6 bg-blue-800 text-white rounded-full mr-3 font-bold">3</span>
            Code & Logic Complexity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-6">
            Focus: Assess how difficult it is to refactor or re-engineer existing code.
          </p>

          <form onSubmit={onSubmit} className="space-y-5">
            <div className="grid gap-2">
              <Label htmlFor="loc">Lines of Code</Label>
              <Select
                id="loc"
                value={locOptions.find(option => option.value === loc)}
                onChange={(selected) => {
                  setLoc((selected as SelectOption | null)?.value || "");
                }}
                options={locOptions}
                placeholder="Select LOC"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="fp">Function Points</Label>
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
              <Label htmlFor="modularity">Code Modularity and Reuse Patterns</Label>
              <Select
                id="modularity"
                value={modularityOptions.find(option => option.value === modularity)}
                onChange={(selected) => {
                  setModularity((selected as SelectOption | null)?.value || "");
                }}
                options={modularityOptions}
                placeholder="Select modularity"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="businessRules">Embedded Business Rules (hard-coded logic)</Label>
              <Select
                id="businessRules"
                value={businessRulesOptions.find(option => option.value === businessRules)}
                onChange={(selected) => {
                  setBusinessRules((selected as SelectOption | null)?.value || "");
                }}
                options={businessRulesOptions}
                placeholder="Select business rules"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="monolith">Interlinked Dependencies / Monolithic Structures</Label>
              <Select
                id="monolith"
                value={monolithOptions.find(option => option.value === monolith)}
                onChange={(selected) => {
                  setMonolith((selected as SelectOption | null)?.value || "");
                }}
                options={monolithOptions}
                placeholder="Select monolith level"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="deprecated">Use of Deprecated Libraries or Languages</Label>
              <Select
                isMulti
                id="deprecated"
                value={deprecatedOptions.filter(option => deprecated.includes(option.value))}
                onChange={(selected) => {
                  setDeprecated((selected as SelectOption[] | null)?.map(i => i.value) || []);
                }}
                options={deprecatedOptions}
                placeholder="Select deprecated libraries"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="docs">Availability of Documentation and Comments</Label>
              <Select
                id="docs"
                value={docsOptions.find(option => option.value === docs)}
                onChange={(selected) => {
                  setDocs((selected as SelectOption | null)?.value || "");
                }}
                options={docsOptions}
                placeholder="Select documentation quality"
              />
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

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
import { submitSecurityCompliance } from "../../../lib/api"

import dynamic from "next/dynamic";
const Select = dynamic(() => import("react-select"), { ssr: false });

export default function SecurityCompliancePage() {
  const [submitted, setSubmitted] = useState(false)
  const [pii, setPii] = useState<string[]>([]);
  const [encryption, setEncryption] = useState<string>("")
  const [regs, setRegs] = useState<string[]>([]);
  const [access, setAccess] = useState<string>("")
  const [audit, setAudit] = useState<string>("")

  const [apiResponse, setApiResponse] = useState<any>(null);

  const piiOptions = ["PII", "PHI", "Financial Data", "None", "Unknown"].map((option) => ({ value: option, label: option }));
  const encryptionOptions = [
    "Full Encryption (at rest & transit)",
    "Partial Encryption",
    "Masking Only",
    "None",
    "Unknown"
  ].map((option) => ({ value: option, label: option }));
  const regsOptions = ["GDPR", "HIPAA", "SOX", "PCI-DSS", "RBI", "FedRAMP", "None"].map((option) => ({ value: option, label: option }));
  const accessOptions = ["LDAP/AD", "OAuth2/SAML", "Local Auth", "Custom", "None"].map((option) => ({ value: option, label: option }));
  const auditOptions = [
    "Centralized (ELK/Splunk)",
    "Application-Level",
    "Database-Level Only",
    "None"
  ].map((option) => ({ value: option, label: option }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const payload = {
      phi: pii,
      mask: encryption,
      regulatory: regs,
      access: access,
      audit: audit,
    }

    console.log("Payload: ", payload);

    try {
      const res = await submitSecurityCompliance(payload);
      setApiResponse(res.data);

      // Log the API response if successful
      console.log("API Response:", res.data);
      sessionStorage.setItem("maa:security", JSON.stringify(res.data));
      console.log("maa:security from /security: ", sessionStorage.getItem("maa:security"));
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
            <span className="flex justify-center items-center w-6 h-6 bg-blue-800 text-white rounded-full mr-3 font-bold">4</span>
            Security & Compliance
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground mb-6">Focus: Identify sensitive data and related obligations.</p>

          <form onSubmit={onSubmit} className="space-y-5">
            <div className="grid gap-2">
              <Label htmlFor="pii">Presence of PII/PHI or Financial Data</Label>
              <Select
                isMulti
                options={piiOptions}
                value={piiOptions.filter(option => pii.includes(option.value))}
                onChange={(selected) => {
                  setPii((selected as SelectOption[] | null)?.map(i => i.value) || []);
                }}
                placeholder="Select Regulatory Mandates"
                className="text-sm"
                classNamePrefix="react-select"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="encryption">Encryption / Masking Requirements</Label>
              <Select
                options={encryptionOptions}
                value={encryptionOptions.find(option => option.value === encryption) || null}
                onChange={(selected) => setEncryption((selected as SelectOption | null)?.value || "")}
                placeholder="Select Encryption / Masking"
                className="text-sm"
                classNamePrefix="react-select"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="regs">Regulatory Mandates (GDPR, HIPAA, SOX, RBI, etc.)</Label>
              <Select
                isMulti
                options={regsOptions}
                value={regsOptions.filter(option => regs.includes(option.value))}
                onChange={(selected) => {
                  setRegs((selected as SelectOption[] | null)?.map(i => i.value) || []);
                }}
                placeholder="Select Regulatory Mandates"
                className="text-sm"
                classNamePrefix="react-select"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="access">Access Control and Authentication Mechanisms</Label>
              <Select
                options={accessOptions}
                value={accessOptions.find(option => option.value === access) || null}
                onChange={(selected) => setAccess((selected as SelectOption | null)?.value || "")}
                placeholder="Select Access Control Mechanism"
                className="text-sm"
                classNamePrefix="react-select"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="audit">Audit and Logging Frameworks</Label>
              <Select
                options={auditOptions}
                value={auditOptions.find(option => option.value === audit) || null}
                onChange={(selected) => setAudit((selected as SelectOption | null)?.value || "")}
                placeholder="Select Audit / Logging Framework"
                className="text-sm"
                classNamePrefix="react-select"
              />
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

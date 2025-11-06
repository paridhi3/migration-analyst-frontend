// app/assessment/aaplications/page.tsx
"use client"

import type React from "react"

import { useMemo, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, SelectScrollUpButton, SelectScrollDownButton } from "@/components/ui/select"
import { Stars } from "@/components/stars"
import { submitApplicationLandscape } from "../../../lib/api"
import { getComplexityColor, SelectOption } from "../../../lib/utils"

import dynamic from "next/dynamic";
const Select = dynamic(() => import("react-select"), { ssr: false });

export default function ApplicationsSystemsPage() {
  const [submitted, setSubmitted] = useState(false)
  const [numApps, setNumApps] = useState<string>("")
  const [integrations, setIntegrations] = useState<string[]>([]);
  const [techStack, setTechStack] = useState<string[]>([]);
  const [versionCompat, setVersionCompat] = useState("")
  const [deployment, setDeployment] = useState<string>("")
  const [apiResponse, setApiResponse] = useState<any>(null);

  const appRanges = ["1-5", "6-10", "11-20", "21-50", "50+"].map((option) => ({ value: option, label: option }));
  const integrationOptions: SelectOption[] = [
    "REST APIs",
    "SOAP APIs",
    "Message Queues (Kafka, RabbitMQ)",
    "File Transfers (SFTP/FTP)",
    "ETL Pipelines",
    "Batch Jobs",
    "Shared Databases",
    "Others",
  ].map((option) => ({ value: option, label: option }));
  const techStackOptions: SelectOption[] = [
    "Java (Spring Boot, J2EE)",
    ".NET",
    "Python (Flask/Django)",
    "Node.js",
    "C/C++",
    "COBOL",
    "Oracle Forms",
    "Mainframe",
    "Unix/Linux",
    "Windows Server",
    "WebLogic",
    "WebSphere",
    "Tomcat",
    "Others (Specify below)"
  ].map((option) => ({ value: option, label: option }));
  const depOptions = [
    "On-Premises",
    "Virtual Machines (VMs)",
    "Cloud (AWS/Azure/GCP)",
    "Hybrid",
    "Mainframe",
    "Proprietary Platform"
  ].map((option) => ({ value: option, label: option }));
  const versionCompatOptions = ["Fully Supported", "Partially Supported", "Deprecated", "Unknown"].map((option) => ({ value: option, label: option }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      app_no: numApps,
      integration: integrations,
      tech_stack: techStack,
      version: versionCompat,
      deployment: deployment,
    };

    try {
      const res = await submitApplicationLandscape(payload);
      setApiResponse(res.data);

      // Log the API response if successful
      console.log("API Response:", res.data);
      sessionStorage.setItem("maa:applications", JSON.stringify(res.data));
      console.log("maa:applications from /applications: ", sessionStorage.getItem("maa:applications"));
    } catch (e: any) {
      console.log("Error:", e); // Log any errors from the API call
    }
    setSubmitted(true);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-1">
            <span className="flex justify-center items-center w-6 h-6 bg-blue-800 text-white rounded-full mr-3 font-bold">1</span>
            Application & System Landscape
          </CardTitle>
        </CardHeader>

        <CardContent>
          <p className="text-sm text-muted-foreground mb-6">
            Focus: Understand the breadth and complexity of what’s being migrated.
          </p>

          <form onSubmit={onSubmit} className="space-y-5">

            <div className="grid gap-2">
              <Label htmlFor="numApps">Number of Applications / Modules</Label>
              <Select
                options={appRanges}
                value={appRanges.find(option => option.value === numApps) || null} // single selected value
                onChange={(selected) => {
                  setNumApps((selected as SelectOption | null)?.value || ""); // single string
                }}
                placeholder="Select Range"
                className="text-sm"
                classNamePrefix="react-select"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="integrations">Integration Points and Dependencies</Label>
              <Select
                isMulti
                options={integrationOptions}
                value={integrationOptions.filter(option => integrations.includes(option.value))}
                onChange={(selected) => {
                  setIntegrations((selected as SelectOption[] | null)?.map(i => i.value) || []);
                }}
                placeholder="APIs, message queues, file transfers, etc."
                className="text-sm"
                classNamePrefix="react-select"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="techStack">Underlying Technology Stack</Label>
              <Select
                isMulti
                options={techStackOptions}
                value={techStackOptions.filter(option => techStack.includes(option.value))}
                onChange={(selected) => {
                  setTechStack((selected as SelectOption[] | null)?.map(i => i.value) || []);
                }}
                placeholder="Select Tech-Stack"
                className="text-sm"
                classNamePrefix="react-select"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="versionCompat">Version and Vendor Compatibility</Label>
              <Select
                options={versionCompatOptions}
                value={versionCompatOptions.find(option => option.value === versionCompat) || null} // single selected value
                onChange={(selected) => {
                  setVersionCompat((selected as SelectOption | null)?.value || ""); // single string
                }}
                placeholder="Select Version and Vendor Compatibility"
                className="text-sm"
                classNamePrefix="react-select"
              />
            </div>

            <div className="grid gap-2">
              <Label>Deployment Model</Label>
              <Select
                options={depOptions}
                value={depOptions.find(option => option.value === deployment) || null} // single selected value
                onChange={(selected) => {
                  setDeployment((selected as SelectOption | null)?.value || ""); // single string
                }}
                placeholder="Select deployment model"
                className="text-sm"
                classNamePrefix="react-select"
              />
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

      {submitted && apiResponse && (
        <Card>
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
                    apiResponse.complexity_level
                  )}`}
                >
                  {apiResponse.complexity_level}
                </span>
              </div>
            </div>

            {/* Explanation Section */}
            <div>
              <div className="text-sm font-semibold mb-2">Explanation</div>
              <p className="text-sm text-muted-foreground">{apiResponse.description}</p>
            </div>

            {/* Key drivers Section */}
            <div>
              <div className="text-sm font-semibold mb-2">Key Drivers</div>
              <ul className="list-disc pl-5 text-sm text-muted-foreground">
                {apiResponse.key_drivers.map((item: string, index: number) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>

            {/* Recommendations Section */}
            <div>
              <div className="text-sm font-semibold mb-2">Recommendations</div>
              <p className="text-sm text-muted-foreground italic">{apiResponse.recommendations}</p>
            </div>
          </CardContent>
        </Card>
      )}

    </div>
  )
}



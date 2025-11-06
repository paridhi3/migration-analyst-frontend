"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Stars } from "@/components/stars"
import { Separator } from "@/components/ui/separator"

import { submitDatabaseArchitecture } from "../../../lib/api"
import { getComplexityColor, SelectOption } from "../../../lib/utils"

import dynamic from "next/dynamic";
const Select = dynamic(() => import("react-select"), { ssr: false });

export default function DatabaseDataPage() {
  const [submitted, setSubmitted] = useState(false)
  const [sourceDB, setsourceDB] = useState<string>("")
  const [objectsNo, setobjectsNo] = useState<string>("")
  const [dataVol, setdataVol] = useState<string>("")
  const [dataGrowthRate, setDataGrowthRate] = useState<string>("")
  const [dataQualityIssues, setdataQualityIssues] = useState<string[]>([]);
  const [archivalPartitioning, setArchivalPartitioning] = useState<string>("")
  const [referenceData, setReferenceData] = useState<string>("")
  const [modelComplexity, setModelComplexity] = useState<string>("")
  const [apiResponse, setApiResponse] = useState<any>(null)

  const sourceDBOptions = [
    "Oracle 11g",
    "Oracle 12c",
    "Oracle 19c",
    "SQL Server 2008",
    "SQL Server 2012",
    "SQL Server 2019",
    "DB2 LUW",
    "PostgreSQL",
    "MySQL",
    "MongoDB",
    "Snowflake",
    "Teradata",
    "Sybase",
    "Others (Text Input)",
  ].map((option) => ({ value: option, label: option }));
  const objectNoOptions = ["Small (<100 tables)", "Medium (100–500)", "Large (500–2000)", "Very Large (>2000)"].map((option) => ({ value: option, label: option }));
  const dataVolOptions = ["<100 GB", "100–500 GB", "500 GB–2 TB", "2–10 TB", ">10 TB"].map((option) => ({ value: option, label: option }));
  const dataGrowthRateOptions = ["<5% per year", "5–15% per year", "15–30% per year", ">30% per year", "Unknown"].map((option) => ({ value: option, label: option }));
  const dataQualityIssuesOptions = [
    "Missing values",
    "Duplicate records",
    "Referential integrity issues",
    "Outdated data",
    "None"
  ].map((option) => ({ value: option, label: option }));
  const archivalPartitioningOptions = ["Yes (Active)", "Yes (Planned)", "No", "Unknown"].map((option) => ({ value: option, label: option }));
  const referenceDataOptions = ["Centralized", "Distributed", "Hard-coded in codebase", "Unknown"].map((option) => ({ value: option, label: option }));
  const modelComplexityOptions = [
    "Simple (few joins, minimal constraints)",
    "Moderate (some dependencies)",
    "Complex (many joins, strong dependencies)"
  ].map((option) => ({ value: option, label: option }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const payload = {
      source_db: sourceDB,
      objects_no: objectsNo,
      data_vol: dataVol,
      data_quality: dataQualityIssues,
      partitioning: archivalPartitioning,
      ref_data: referenceData,
      data_model_complexity: modelComplexity,
    }

    console.log("Payload: ", payload)

    try {
      const res = await submitDatabaseArchitecture(payload)
      setApiResponse(res.data);

      // Log the API response if successful
      console.log("API Response:", res.data);
      sessionStorage.setItem("maa:database", JSON.stringify(res.data));
      console.log("maa:database from /database: ", sessionStorage.getItem("maa:database"));
    } catch (e: any) {
      console.log("Error:", e)
    }

    setSubmitted(true)
  }

  return (
    <div className="space-y-6 flex flex-col items-center">
      {/* --- Form Card --- */}
      <Card className="w-full ">
        <CardHeader>
          <CardTitle className="flex items-center gap-1">
            <span className="flex justify-center items-center w-6 h-6 bg-blue-800 text-white rounded-full mr-3 font-bold">
              2
            </span>
            Database & Data Architecture
          </CardTitle>
        </CardHeader>

        <CardContent>
          <p className="text-sm text-muted-foreground mb-6">
            Focus: Evaluate the structure, volume, and data quality.
          </p>

          <form onSubmit={onSubmit} className="space-y-5">

            <div className="grid gap-2">
              <Label htmlFor="sourceDB">Database Type and Version</Label>
              <Select
                options={sourceDBOptions}
                value={sourceDBOptions.find(option => option.value === sourceDB) || null} // single selected value
                onChange={(selected) => {
                  setsourceDB((selected as SelectOption | null)?.value || ""); // single string
                }}
                placeholder="Select Source Database"
                className="text-sm"
                classNamePrefix="react-select"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="objectsNo">Number of Database Objects</Label>
              <Select
                options={objectNoOptions}
                value={objectNoOptions.find(option => option.value === objectsNo) || null} // single selected value
                onChange={(selected) => {
                  setobjectsNo((selected as SelectOption | null)?.value || ""); // single string
                }}
                placeholder="Select number of database objects such as tables, views, functions, etc."
                className="text-sm"
                classNamePrefix="react-select"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="dataVol">Data Volume</Label>
              <Select
                options={dataVolOptions}
                value={dataVolOptions.find(option => option.value === dataVol) || null} // single selected value
                onChange={(selected) => {
                  setdataVol((selected as SelectOption | null)?.value || ""); // single string
                }}
                placeholder="Mention details about data volume"
                className="text-sm"
                classNamePrefix="react-select"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="dataVol">Data Growth Rate</Label>
              <Select
                options={dataGrowthRateOptions}
                value={dataGrowthRateOptions.find(option => option.value === dataGrowthRate) || null} // single selected value
                onChange={(selected) => {
                  setDataGrowthRate((selected as SelectOption | null)?.value || ""); // single string
                }}
                placeholder="Mention details about data growth rate"
                className="text-sm"
                classNamePrefix="react-select"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="dataQualityIssues">Data Quality / Consistency Issues</Label>
              <Select
                isMulti
                options={dataQualityIssuesOptions}
                value={dataQualityIssuesOptions.filter(option => dataQualityIssues.includes(option.value))}
                onChange={(selected) => {
                  setdataQualityIssues((selected as SelectOption[] | null)?.map(i => i.value) || []);
                }}
                placeholder="Select data quality / consistency issues"
                className="text-sm"
                classNamePrefix="react-select"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="archivalPartitioning">Archival / Partitioning / Historical Data Handling</Label>
              <Select
                options={archivalPartitioningOptions}
                value={archivalPartitioningOptions.find(option => option.value === archivalPartitioning) || null} // single selected value
                onChange={(selected) => {
                  setArchivalPartitioning((selected as SelectOption | null)?.value || ""); // single string
                }}
                placeholder="Mention details about Archival / partitioning / historical data handling"
                className="text-sm"
                classNamePrefix="react-select"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="referenceData">Reference Data and Lookup Logic</Label>
              <Select
                options={referenceDataOptions}
                value={referenceDataOptions.find(option => option.value === referenceData) || null} // single selected value
                onChange={(selected) => {
                  setReferenceData((selected as SelectOption | null)?.value || ""); // single string
                }}
                placeholder="Mention details about Reference Data and Lookup Logic"
                className="text-sm"
                classNamePrefix="react-select"
              />
            </div>

            <div className="grid gap-2">
              <Label htmlFor="modelComplexity">Data Model Complexity</Label>
              <Select
                options={modelComplexityOptions}
                value={modelComplexityOptions.find(option => option.value === modelComplexity) || null} // single selected value
                onChange={(selected) => {
                  setModelComplexity((selected as SelectOption | null)?.value || ""); // single string
                }}
                placeholder="Mention details about Data model complexity"
                className="text-sm"
                classNamePrefix="react-select"
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <Button type="submit" className="cursor-pointer">
                Submit
              </Button>
              <Link href="/assessment/code">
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

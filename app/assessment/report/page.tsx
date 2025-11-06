"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import ReactMarkdown from "react-markdown"
import { generateMigrationReport } from "../../../lib/api"

export default function ReportPage() {
    const [apiResponse, setApiResponse] = useState<any>(null);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    // Function to build payload and fetch report
    const fetchReport = async () => {
        const payload = {
            migration_complexity_assessor_task_result: sessionStorage.getItem("maa:applications")
                ? JSON.parse(sessionStorage.getItem("maa:applications")!)
                : null,
            data_migration_effort_estimator_task_result: sessionStorage.getItem("maa:database")
                ? JSON.parse(sessionStorage.getItem("maa:database")!)
                : null,
            refactoring_estimator_task_result: sessionStorage.getItem("maa:code")
                ? JSON.parse(sessionStorage.getItem("maa:code")!)
                : null,
            security_compliance_effort_estimator_task_result: sessionStorage.getItem("maa:security")
                ? JSON.parse(sessionStorage.getItem("maa:security")!)
                : null,
            environment_setup_effort_estimator_task_result: sessionStorage.getItem("maa:readiness")
                ? JSON.parse(sessionStorage.getItem("maa:readiness")!)
                : null,
        };

        try {
            const res = await generateMigrationReport(payload);
            console.log("API Response:", res.data);  // Log the full response

            setApiResponse(res.data); // Store the API response

        } catch (e: any) {
            console.error("Error fetching report:", e);
            setErrorMessage("An error occurred while generating the report. Please try again later.");
        }
    };

    // Automatically fetch the report on component mount
    useEffect(() => {
        fetchReport();
    }, []);

    return (
        <div className="space-y-6">
            {errorMessage && (
                <div className="text-center text-red-500">
                    <p>{errorMessage}</p>
                </div>
            )}

            {apiResponse ? (
                <div className="flex justify-center w-full mt-6">
                    <Card className="w-full shadow-md border border-border/50">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-lg font-semibold">Migration Assessment Report</CardTitle>
                            <p className="text-sm text-muted-foreground">
                                Summary of migration complexity, effort, and estimated resources.
                            </p>
                        </CardHeader>

                        <CardContent className="space-y-6">
                            {/* Ensure apiResponse is an array and access the first string */}
                            {Array.isArray(apiResponse) && apiResponse.length > 0 ? (
                                <ReactMarkdown>{apiResponse[0]}</ReactMarkdown> // Render the markdown string
                            ) : (
                                <p>No report data available</p> // Fallback if apiResponse is empty or not as expected
                            )}
                        </CardContent>
                    </Card>
                </div>
            ) : !errorMessage ? (
                <p className="text-center text-muted-foreground">Loading report...</p>
            ) : null}
        </div>
    );
}

// "use client"

// import { useState, useEffect } from "react"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { generateMigrationReport } from "../../../lib/api"

// export default function ReportPage() {
//     const [apiResponse, setApiResponse] = useState<any>(null);
//     const [errorMessage, setErrorMessage] = useState<string | null>(null);

//     // Define the payload type to be more explicit
//     type Payload = {
//         migration_complexity_assessor_task_result: any | null;
//         data_migration_effort_estimator_task_result: any | null;
//         refactoring_estimator_task_result: any | null;
//         security_compliance_effort_estimator_task_result: any | null;
//         environment_setup_effort_estimator_task_result: any | null;
//     };

//     // Function to build payload and fetch report
//     const fetchReport = async () => {
//         // Prepare the payload, checking sessionStorage for each item
//         const payload: Payload = {
//             migration_complexity_assessor_task_result: sessionStorage.getItem("maa:applications")
//                 ? JSON.parse(sessionStorage.getItem("maa:applications")!)
//                 : null,
//             data_migration_effort_estimator_task_result: sessionStorage.getItem("maa:database")
//                 ? JSON.parse(sessionStorage.getItem("maa:database")!)
//                 : null,
//             refactoring_estimator_task_result: sessionStorage.getItem("maa:code")
//                 ? JSON.parse(sessionStorage.getItem("maa:code")!)
//                 : null,
//             security_compliance_effort_estimator_task_result: sessionStorage.getItem("maa:security")
//                 ? JSON.parse(sessionStorage.getItem("maa:security")!)
//                 : null,
//             environment_setup_effort_estimator_task_result: sessionStorage.getItem("maa:readiness")
//                 ? JSON.parse(sessionStorage.getItem("maa:readiness")!)
//                 : null
//         };

//         // Log each sessionStorage item for debugging
//         console.log("Session Storage Values:");
//         console.log("maa:applications: ", sessionStorage.getItem("maa:applications"));
//         console.log("maa:database: ", sessionStorage.getItem("maa:database"));
//         console.log("maa:code: ", sessionStorage.getItem("maa:code"));
//         console.log("maa:security: ", sessionStorage.getItem("maa:security"));
//         console.log("maa:readiness: ", sessionStorage.getItem("maa:readiness"));

//         console.log("Payload constructed: ", payload);  // Log the constructed payload

//         // Check and log each input individually
//         const missingInputs = Object.keys(payload).filter((key) => {
//             const value = payload[key as keyof Payload];
//             if (value === null) {
//                 console.log(`Missing input for: ${key}`);  // Log missing inputs
//             }
//             return value === null;
//         });

//         if (missingInputs.length > 0) {
//             setErrorMessage(`Missing inputs: ${missingInputs.join(', ')}. Please complete the required tasks before generating the report.`);
//             return; // Skip the API call if inputs are missing
//         }

//         setErrorMessage(null); // Clear any previous error messages

//         console.log("Payload ready, fetching report...");

//         try {
//             // Make the API request to generate the report
//             const res = await generateMigrationReport(payload);
//             console.log("res.data: ", res.data);
//             setApiResponse(res.data);

//             // Optionally store the final report in sessionStorage
//             sessionStorage.setItem("maa:report", JSON.stringify(res.data));
//         } catch (e: any) {
//             console.error("Error fetching report:", e);
//             setErrorMessage("An error occurred while generating the report. Please try again later.");
//         }
//     };

//     // Automatically fetch the report on component mount
//     useEffect(() => {
//         fetchReport();
//     }, []);

//     return (
//         <div className="space-y-6">
//             {errorMessage && (
//                 <div className="text-center text-red-500">
//                     <p>{errorMessage}</p>
//                 </div>
//             )}

//             {apiResponse ? (
//                 <div className="flex justify-center w-full mt-6">
//                     <Card className="w-full shadow-md border border-border/50">
//                         <CardHeader className="pb-3">
//                             <CardTitle className="text-lg font-semibold">Migration Assessment Report</CardTitle>
//                             <p className="text-sm text-muted-foreground">
//                                 Summary of migration complexity, effort, and estimated resources.
//                             </p>
//                         </CardHeader>

//                         <CardContent className="space-y-6">
//                             <pre className="whitespace-pre-wrap">
//                                 {JSON.stringify(apiResponse, null, 2)}
//                             </pre>
//                         </CardContent>
//                     </Card>
//                 </div>
//             ) : !errorMessage ? (
//                 <p className="text-center text-muted-foreground">Loading report...</p>
//             ) : null}
//         </div>
//     );
// }

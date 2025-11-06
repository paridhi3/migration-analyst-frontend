import axios from 'axios';

const BASE_URL = 'http://localhost:8000'; // Update if deployed

// Function to submit Application Landscape data
export const submitApplicationLandscape = async (formData: any) => {
  return axios.post(`${BASE_URL}/application_landscape/`, formData);
};

// Function to submit Database Architecture data
export const submitDatabaseArchitecture = async (formData: any) => {
  return axios.post(`${BASE_URL}/database_architecture/`, formData);
};

// Function to submit Code and Logic Complexity data
export const submitCodeLogicComplexity = async (formData: any) => {
  return axios.post(`${BASE_URL}/code_logic_complexity/`, formData);
};

// Function to submit Security and Compliance data
export const submitSecurityCompliance = async (formData: any) => {
  return axios.post(`${BASE_URL}/security_compliance/`, formData);
};

// Function to submit Human and Organizational Readiness data
export const submitHumanOrganizationalReadiness = async (formData: any) => {
  return axios.post(`${BASE_URL}/human_organizational_readiness/`, formData);
};

// Function to generate migration report
export const generateMigrationReport = async (formData: any) => {
  return axios.post(`${BASE_URL}/generate_report/`, formData);
};

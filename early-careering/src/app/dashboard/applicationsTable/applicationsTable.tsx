"use client"

import { useEffect } from "react";


type ApplicationRow = {
  id: string;
  title: string;
  companyName: string | null;
};

// This table will house all of the users job applications that he is tracking.
export function ApplicationsTable({applications}: {applications: ApplicationRow[]}){
    return(
        <table>
            <thead>
                <tr>
                    <th><input type="checkbox" id="delete-all-apps" name="delete-all-apps" /></th>
                    <th>Job Title</th>
                    <th>Applied Date</th>
                    <th>Notes</th>
                    <th></th>
                </tr>
            </thead>
            <tbody>
                {applications.map((job) =>(
                <tr key={job.id}>
                    <td>{job.id}</td>
                    <td>{job.title}</td>
                    <td>{job.companyName}</td>
                    <td>Yes</td>
                    <td>Yes</td>
                </tr>
                ))}
            </tbody>
        </table>
    )
}
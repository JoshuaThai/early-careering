// Contains the Add Job Modal window
"use client";
import styles from "./dashboard.module.css";
import { use, useEffect, useState } from "react";
import { createJobAction } from "./job-action";



function CompanyLogo({domain}: {domain: string}) {
  const hostname = domain.trim();
  const token = process.env.NEXT_PUBLIC_LOGO_DEV_PUBLISHABLE;
  const placeholder = "https://placehold.co/256x256";

  const logoUrl = hostname && token
    ? `https://img.logo.dev/${encodeURIComponent(hostname)}?token=${encodeURIComponent(token)}&size=128&retina=true&fallback=404`
    : null;

  return (
    <img
      key={logoUrl ?? placeholder}
      src={logoUrl ?? placeholder}
      alt={logoUrl ? `${hostname} logo` : "Company logo placeholder"}
      onError={(e) => {
        const img = e.currentTarget;
        if (img.src !== placeholder) {
          img.alt = "Company logo placeholder";
          img.src = placeholder;
        }
      }}
      style={{ border: "3px solid black" }}
    />
  );
}

// Continue to work on fixing the styling of the form and add its functionality.
export function AddJobModal({modalVisible, setModalVisible}:{modalVisible: boolean,
    setModalVisible: (newValue: boolean) => void;
}){
    
    const [companyName, setCompanyName] = useState("");
    const [jobTitle, setJobTitle] = useState("");
    const [description, setDescription] = useState("");
    const [jobURL, setJobURL] = useState("");
    const [companyWebsite, setCompanyWebsite] = useState("");
    const [appStatus, setAppStatus] = useState("Applied");
    const [appDate, setAppDate] = useState("");
    const [minimumSalary, setMinimumSalary] = useState("");
    const [maximumSalary, setMaximumSalary] = useState("");
    const [locationType, setLocationType] = useState("");
    const [location, setLocation] = useState("");
    const [employmentType, setEmploymentType] = useState("Full-Time");
    const [notes, setNotes] = useState("");

    useEffect(() =>{

    }, [companyName]);

    function resetForm(){
        setCompanyName("");
        setJobTitle("");
        setDescription("");
        setJobURL("");
        setCompanyWebsite("");
        setAppStatus("Applied");
        setAppDate("");
        setMinimumSalary("");
        setMaximumSalary("");
        setLocationType("");
        setLocation("");
        setEmploymentType("Full-Time");
        setNotes("");
    }

    async function addJob(){

        await createJobAction({
            companyName,
            title: jobTitle,
            description,
            jobUrl: jobURL,
            logoTitle: companyWebsite,
            applyDate: appDate,
            applicationStatus: appStatus,
            minimumSalary: minimumSalary.trim() || null,
            maximumSalary: maximumSalary.trim() || null,
            locationType,
            location,
            employmentType,
            notes,
        });

        setModalVisible(false);
        resetForm();
    }

    return(
        <div className={styles.addJobContainer} style={{display: modalVisible ? "flex" : "none"}}>
            <div className={styles.addJobModal}>
                <div className={styles.addJobTopBar}>
                    <button onClick={() =>{
                        setModalVisible(false)
                    }}>X</button>
                    <div className={styles.addJobModalTitle}>
                        <h1>Add a Job</h1>
                        <hr style={{color: "black", 
                            width:"50%", 
                            height:"4px",
                            border: "none",
                            backgroundColor: "grey"}} />
                    </div>
                </div>
                {/* The Add Job Form*/}
                <form 
                className={styles.addJobContent}
                onSubmit={async (e) =>{
                    e.preventDefault();
                    await addJob();
                }}
                onReset={(e) =>{
                    e.preventDefault();
                    resetForm();
                }}
                >
                    {/* First section with logo upload and questions
                    that ask for company name and job title */}
                    <div className={styles.companyAndTitleContainer}>
                        {/* Add an image or logo.dev element here
                        so user can add the logo image of the company 
                        they are applying for */}
                        <CompanyLogo domain={companyWebsite} />
                        <div className={styles.companyAndTitle}>
                            <label htmlFor="company-name">Company Name</label>
                            <br />
                            <br />
                            <input type="text" id="company-name" 
                            name="company-name" title="company-name"
                            value={companyName}
                            onChange={(e) =>{
                                setCompanyName(e.currentTarget.value)
                            }} required></input>
                            <br/>
                            <br/>

                            <label htmlFor="job-title">Job Title</label>
                            <br />
                            <br />
                            <input type="text" id="job-title" 
                            name="job-title" title="job-title"
                            value={jobTitle}
                            onChange={(e) =>{
                                setJobTitle(e.currentTarget.value)
                            }} required></input>
                            <br/>
                            <br/>
                            <div className={styles.wrongLogo}
                            style={{display: companyWebsite === "" ? "none" : "flex"}}>
                                <p 
                                style={{color:"red"}
                                }>Wrong Logo? Click here to fix!</p>
                            </div>
                        </div>
                    </div>
                    <div className={styles.otherJobInfo}>
                        <label htmlFor="job-description">Description</label>
                        <br />
                        <br />
                        <input type="text" id="job-description" 
                        name="job-description" title="job-description"
                        value={description}
                        onChange={(e) =>{
                            setDescription(e.currentTarget.value)
                        }}></input>
                        <br/>
                        <br/>
                        <label htmlFor="job-url">Job Posting URL</label>
                        <br />
                        <br />
                        <input type="text" id="job-url" 
                        name="job-url" title="job-url"
                        value={jobURL}
                        onChange={(e) => setJobURL(e.currentTarget.value)}></input>
                        <br/>
                        <br/>
                        <label htmlFor="company-website">Company Website</label>
                        <br />
                        <br />
                        <input type="text" id="company-website" 
                        name="company-website" title="company-website"
                        value={companyWebsite}
                        onChange={(e) => setCompanyWebsite(e.currentTarget.value)}></input>
                        {/* <input type="text" id="job-url" 
                        name="job-url" title="job-url"
                        value={jobURL}
                        onChange={(e) => setJobURL(e.currentTarget.value)}></input> */}
                        <br/>
                        <br/>
                        <h1 className={styles.addJobHeadings}>Application Info</h1>
                        <div className={styles.applicationInfoContainer}>
                            <div className={styles.applicationInfo}>
                                <label 
                                htmlFor="app-status">Application Status</label>
                                <br />
                                <br />
                                <select id="app-status"
                                value={appStatus}
                                onChange={(e) => setAppStatus(e.currentTarget.value)}>
                                    <option>Applied</option>
                                    <option>Interviewing</option>
                                    <option>Awaiting Decision</option>
                                    <option>Decision Made</option>
                                    <option>Archived</option>
                                </select>
                                <br/>
                                <br/>
                                <label htmlFor="app-date">Application Date</label>
                                <br />
                                <br />
                                <input type="date" id="app-date" 
                                name="app-date" title="app-date"
                                value={appDate}
                                onChange={(e) => setAppDate(e.currentTarget.value)}
                                required>

                                </input>
                                <br/>
                                <br/>
                            </div>

                            <br/>
                            <br/>
                            <h1 className={styles.addJobHeadings}>Salary</h1>
                            <div className={styles.applicationInfoContainer}>
                                <div className={styles.applicationInfo}>
                                    <label 
                                    htmlFor="minimum-salary">Minimum Salary</label>
                                    <br />
                                    <br />
                                    <input type="number" id="minimum-salary" 
                                    name="minimum-salary" title="minimum-salary"
                                    value={minimumSalary}
                                    onChange={(e) => setMinimumSalary(e.currentTarget.value)}></input>
                                    <br/>
                                    <br/>
                                    <label 
                                    htmlFor="maximum-salary">Maximum Salary</label>
                                    <br />
                                    <br />
                                    <input type="number" id="maximum-salary" 
                                    name="maximum-salary" title="maximum-salary"
                                    value={maximumSalary}
                                    onChange={(e) => setMaximumSalary(e.currentTarget.value)}></input>
                                    <br/>
                                    <br/>
                                </div>
                            </div>
                            <br/>
                            <br/>
                            <h1 className={styles.addJobHeadings}>Location</h1>
                            <div className={styles.applicationInfoContainer}>
                                <div className={styles.applicationInfo}>
                                    <label 
                                    htmlFor="location-type">Location Type</label>
                                    <br />
                                    <br />
                                    <select id="location-type"
                                    value={locationType}
                                    onChange={(e) => setLocationType(e.currentTarget.value)}>
                                        <option>In-Person</option>
                                        <option>Hybrid</option>
                                        <option>Remote</option>
                                    </select>
                                    <br/>
                                    <br/>
                                    {/* Location field only show if the user
                                     selects In-Person/Hybrid for location type */}
                                    <label 
                                    htmlFor="location">Location</label>
                                    <br />
                                    <br />
                                    <input type="text" id="location" 
                                    name="location" title="location"
                                    value={location}
                                    onChange={(e) => setLocation(e.currentTarget.value)}></input>
                                    <br/>
                                    <br/>
                                </div>
                            </div>
                            <br/>
                            <br/>
                            <h1 className={styles.addJobHeadings}>Employment Type</h1>
                            <div className={styles.applicationInfoContainer}>
                                <div className={styles.applicationInfo}>
                                    <label 
                                    htmlFor="employment-type">Employment Type</label>
                                    <br />
                                    <br />
                                    <select id="employement-type"
                                    value={employmentType}
                                    onChange={(e) => setEmploymentType(e.currentTarget.value)}>
                                        <option>Full-Time</option>
                                        <option>Part-Time</option>
                                        <option>Intern</option>
                                        <option>Freelance</option>
                                        <option>Temporary</option>
                                    </select>
                                    <br/>
                                    <br/>
                                </div>
                            </div>
                            
                        </div>
                        <label htmlFor="notes"
                        style={{fontSize: "32px"}}>Notes</label>
                        <br />
                        <br />
                        <textarea 
                        placeholder="Enter any notes on this job application here!"
                        value={notes}
                        onChange={(e) =>{
                            setNotes(e.currentTarget.value)
                        }}></textarea>
                        <br/>
                        <br/>
                    </div>
                    <div className={styles.addJobButtons}>
                        <button type="reset">Clear All</button>
                        <button type="submit">Submit</button>
                    </div>
                </form>
            </div>
        </div>
    )
}
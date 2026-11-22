"use client";
import styles from "./dashboard.module.css";
import { use, useEffect, useState } from "react";

export function Hero({name}:{name: string}){
    return(
        <section className={styles.heroSection}>
            <div className={styles.circle}>
            </div>
            <div className={styles.heroSectionTitles}>
                <h1 id={"heroTitle"}>Welcome, {name}!</h1>
            </div>
        </section>
    )
}

function CompanyLogo({domain}: {domain: string}) {
  return (
    <div>
        <img
        src={`https://img.logo.dev/${domain}?token=${process.env.LOGO_DEV_PUBLISHABLE}`}
        alt={`${domain} logo`}
        style={{border: "1px solid black"}}
        />
    </div>
  );
}



// Figure out how to move this to the top of the DOM, so it appears on top!
function AddJobModal({modalVisible, setModalVisible}:{modalVisible: boolean,
    setModalVisible: (newValue: Boolean) => void;
}){
    // useEffect(() =>{
    //     console.log("Modal visibility modified");
    // }, [modalVisible]);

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
                <form className={styles.addJobContent}>
                    {/* First section with logo upload and questions
                    that ask for company name and job title */}
                    <div className={styles.companyAndTitleContainer}>
                        {/* Add an image or logo.dev element here
                        so user can add the logo image of the company 
                        they are applying for */}
                        <CompanyLogo domain={"nike.com"} />
                        <div className={styles.companyAndTitle}>
                            <label htmlFor="company-name">Company Name</label>
                            <br />
                            <br />
                            <input type="text" title="company-name"></input>
                            <br/>
                            <br/>

                            <label htmlFor="job-title">Job Title</label>
                            <br />
                            <br />
                            <input type="text" title="job-title"></input>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    )
}

export function TrackerButtons(){
    var [modalVisible, setModalVisible] = useState(false);


    return(
        <div>
            <AddJobModal modalVisible={modalVisible} setModalVisible={setModalVisible}/>
            <div className={styles.trackerButtonsContainer}>
                <section className={styles.trackerButtonsInnerContainer}>
                    <button 
                    className={styles.trackerButtons}
                    onClick={() =>{
                        setModalVisible(true)
                    }}>Add a Job</button>
                    <button className={styles.trackerButtons}>View Job Search Stats</button>
                    <button className={styles.trackerButtons}>Ask EarlyBot</button>
                    <button className={styles.trackerButtons}>Generate Resume & Cover Letters</button>
                </section>
            </div>
        </div>
    )
}

export function TableButtons(){

    return(
        <div className={styles.tableButtonsContainer}>
            <div className={styles.tableButtonsSelection}>
                <select>
                    <option>Applied</option>
                    <option>Interviewing</option>
                    <option>Awaiting Decision</option>
                    <option>Decision Made</option>
                    <option>Archived</option>
                </select>
            </div>
            <br />
            <div className={styles.tableButtonsInnerContainer}>
                <button>Applied</button>
                <button>Interviewing</button>
                <button>Awaiting Decision</button>
                <button>Decision Made</button>
                <button>Archived</button>
            </div>
            <div className={styles.tableButtonsInnerContainer2}>
                <select>
                    <option>Ascending</option>
                    <option>Descending</option>
                </select>
                {/* <select>
                    <option>Yes</option>
                </select> */}
            </div>
        </div>
    )
}
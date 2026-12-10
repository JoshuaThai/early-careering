import {Header, Footer} from "../components/main";
import { ApplicationsTable } from "./applicationsTable/applicationsTable";
import { auth } from "@/lib/auth"; 
import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { desc, eq } from "drizzle-orm";
import { db } from "@/db/db";
import { application } from "@/db/job-schema";

import styles from "./dashboard.module.css";
import "./dashboard.css";
import { Hero, TrackerButtons, TableButtons } from "./components";



async function Applications(){
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session) {
        redirect("/login");
    }

    const applications = await db
        .select({
            id: application.id,
            title: application.title,
            companyName: application.companyName,
        })
        .from(application)
        .where(eq(application.userId, session.user.id))
        .orderBy(desc(application.createdAt));

    // const user = session.user;
    return(
        <section className={styles.applicationsContainer}>
            <h1 style={{fontSize : "42px"}}>All Job Applications ({applications.length})</h1>
            <TableButtons />
            <ApplicationsTable applications={applications}/>
        </section>
    )
}

export default async function Tracker() {
    const session = await auth.api.getSession({
        headers: await headers(),
    });

    if (!session) {
        redirect("/login");
    }

    const user = session.user;

    return (
        <div>
            <Header />
            <Hero name={user.name} />
            <main>
                <TrackerButtons />
                <Applications />
                {/* <h1>Tracker Page</h1>
                <h2>My Industry: {user.industry}</h2>
                <h3>User ID: {user.id}</h3> */}
                {/* <LogoutButton /> */}
            </main>
            <Footer />
        </div>
    )
}
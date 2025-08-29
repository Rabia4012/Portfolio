import React from "react";

export default function Main(){
    return(
        <main className="main">
            <h1 id="h1">Welcome to My Portfolio</h1>
            <h2>Rabia Rasul</h2>
            <button className="view-project" onClick={() => window.location.href='/projects'}>View Projects</button>
            <button className="contact-button" onClick={() => window.location.href='/contact'}>Contact</button>
        </main>
    )
}
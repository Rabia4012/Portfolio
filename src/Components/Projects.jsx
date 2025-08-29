export default function Projects(){
    return(
        <section className="projects">
            <h2 id="projectsh2">My projects</h2>


            <a href="https://github.com/Rabia4012/prosjekthylletid" className="my-projects" target="_blank" rel="noopener noreferrer">
                <h3>Prosjekt Bibliotek Hylletid</h3>
                <p>Worked in an interdisciplinary team to prototype an automated data collection and reporting dashboard for the
                    cloud-based library system Quria. The goal was to help librarians gain insights into how long reserved items
                    remain on the pickup shelf before being collected.
                    
                    The dashboard provides statistical visualizations such as:</p>
                    <ul>
                        <li>Number of days items wait before pickup</li>
                        <li>Total number of reserved items currently on the shelf</li>
                        <li>Percentage of reservations collected within the deadline</li>
                    </ul>
                    <p>Additional functionality includes report generation over configurable time periods (e.g., 7, 30, 90 days)
                        and automated reminders sent to borrowers when deadlines approach.
                        The frontend was built with React (JSX) and styled using CSS, while Axios handled HTTP requests.
                         A lightweight SQLite database was used in prototyping, with a planned integration into a larger 
                         cloud-based backend. This project not only strengthened technical skills in full-stack development
                          but also provided valuable experience working in a cross-functional team with real-world stakeholders.</p>
            </a>
            
                <a href="https://github.com/Rabia4012/Ticket-Reservation" className="my-projects" target="_blank" rel="noopener noreferrer">
                <h3>Ticket Reservation System</h3>
                <p>This application is designed for managing ticket registrations through a relational database.
                    Users provide input via forms, with regular expressions ensuring correct formats for phone numbers
                    and email addresses. All tickets are securely stored on the server and automatically sorted in alphabetical
                    order by last name for clarity.<br></br>
                    The system includes two core features:
                    <ul>
                        <li>A “Buy Ticket” button that adds one or more tickets to the database.</li>
                        <li>A “Delete All Tickets” button that clears all existing ticket records.</li>
                    </ul>
                    </p>

                <img src="/Bilder/ticket-reservation.png" alt="Ticket Reservation System" />
               </a>

                <a href="https://github.com/Rabia4012/DRTP-Reliable-File-Transfer-over-UDP" className="my-projects" target="_blank" rel="noopener noreferrer">
                <h3>Reliable File Transfer with DRTP (UDP)</h3>
                <p>
                    This project implements a reliable file transfer protocol on top of UDP,
                    called DRTP (Data Reliable Transfer Protocol). The application can run in server mode,
                    listening for incoming connections and receiving files, 
                    or in client mode, sending files reliably to the server.
                    Reliability is ensured through:
                    <ul>
                        <li>Three-way handshake for connection setup</li>
                        <li>Sliding window with Go-Back-N retransmission</li>
                        <li>Timeout-based recovery from packet loss</li>
                    </ul>
                    By combining these mechanisms, the project demonstrates how a transport-layer protocol can be built
                    from scratch to achieve dependable and ordered file transfers, even over the inherently unreliable UDP.
                </p>
               </a>
        </section>
    )
}
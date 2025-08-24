import { useNavigate } from "react-router-dom";
export default function Header(){
    const navigate = useNavigate();
    return(
        <header className="header">
            <ul>
                <li><a href="/">Home</a></li>
                <li><a href="/projects">Projects</a></li>
                <li><a href="/about">About Me</a></li>
                <li><a href="/contact">Contact</a></li>
                <li><a href="https://github.com/Rabia4012" target="_blank" rel="noopener noreferrer"><img src="Bilder/github-icon.png" alt="GitHub" /></a></li>
                <li><a href="https://www.linkedin.com/in/rabia-rasul-720297360/" target="_blank" rel="noopener noreferrer"><img src="Bilder/linkedin-icon.png" alt="LinkedIn" /></a></li>
            </ul>
        </header>
    )
}
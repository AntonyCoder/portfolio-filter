import Toolbar from "../Toolbar/Toolbar";
import { projects } from "./projects";
import Projectlist from "../Projectlist/Projectlist";
import { useState } from "react";
import './Portfolio.css';

function Portfolio() {
    const [filter, setFilter] = useState('All');

    let filteredProjects;

    if (filter === 'All') {
        filteredProjects = projects;
    } else {
        filteredProjects = projects.filter((item) => item.category === filter)
    }
    
    return (
        <div className="portfolio">
            <Toolbar
                filters={["All", "Websites", "Flayers", "Business Cards"]}
                selected={filter}
                onSelectFilter={setFilter} />
            <Projectlist projects={filteredProjects} />
        </div>
    )
}

export default Portfolio;
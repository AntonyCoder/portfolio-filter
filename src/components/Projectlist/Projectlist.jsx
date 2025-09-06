import './Projectlist.css';

function Projectlist({ projects }) {
    return (
        <div className="projects-wrapper">
            {projects.map(({ img }, projectIndex) => (
                <img
                    key={projectIndex}
                    src={img}
                    alt="project-image"
                    className="project-image" />
            ))}
        </div>
    )
}

export default Projectlist;
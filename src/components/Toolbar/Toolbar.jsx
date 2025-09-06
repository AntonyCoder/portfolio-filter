import './Toolbar.css'
function Toolbar({ filters, selected, onSelectFilter }) {

    return (
        <div className="toolbar-wrapper">
            {filters.map((filter, filterIndex) => (
                <button
                    key={filterIndex}
                    className={`toolbar-item ${selected === filter ? 'active' : ''}`}
                    onClick={() => onSelectFilter(filter)}>
                    {filter}
                </button>
            )
            )}
        </div>
    )
}

export default Toolbar;
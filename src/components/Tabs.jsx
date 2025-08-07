export function Tabs(props) {
   const { todos, selectedTab, setSelectedTab } = props

   const tabs = ['All', 'Active', 'Completed']

     return (
        <nav className="tab-container">
            {tabs.map((tab,tabIndex) => {
                const numOfTask = tab === 'All' ?
                todos.length :
                tab === 'Active' ?
                todos.filter(val => !val.complete).
                    length : 
                    todos.filter(val => val.complete).length

                return (
                    <button onClick={() => {setSelectedTab(tab)}} key={tabIndex} className={"tab-button" + tab === selectedTab ? 'tab-selected' : ''}>
                        <h4>{tab} <span>({numOfTask})</span> </h4>

                    </button>
                )
            })}
        </nav>
    )
}
import './index.css'

const TabItem = props => {
  const {eachTab, tabCall} = props
  const {displayText, tabId} = eachTab

  const callTab = () => {
    tabCall(tabId)
  }

  return (
    <li className="list">
      <button type="button" className="btn" onClick={callTab}>
        {displayText}
      </button>
    </li>
  )
}

export default TabItem

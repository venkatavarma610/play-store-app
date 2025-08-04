
import './index.css'


const AppItem = props => {
  const {eachApp} = props
  const {appName, imageUrl} = eachApp
  return (
    <li className="app-list">
      <img src={imageUrl} alt={appName} className="img" />
      <h1 className="heading">{appName}</h1>
    </li>
  )
}

export default AppItem

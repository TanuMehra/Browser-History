import './index.css'

const HistoryItem = props => {
  const {historyDetails, deleteHistory} = props
  const {id, timeAccessed, logoUrl, title, domainUrl} = historyDetails

  const onDelete = () => {
    deleteHistory(id)
  }

  return (
    <li className="list-item">
      <div className="left-contaimer">
        <p className="time">{timeAccessed}</p>
        <img alt="domain logo" src={logoUrl} />
        <p className="title">{title} </p>
        <p className="domain">{domainUrl} </p>
      </div>
      <button
        data-testid="delete"
        type="button"
        className="button"
        onClick={onDelete}
      >
        <img
          alt="delete"
          src="https://assets.ccbp.in/frontend/react-js/delete-img.png"
        />
      </button>
    </li>
  )
}
export default HistoryItem

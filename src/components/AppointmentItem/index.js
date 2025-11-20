import './index.css'

const AppointmentItem = props => {
  const {appointment, toggleStar} = props
  const {id, title, formattedDate, isStarred} = appointment

  const starImg = isStarred
    ? 'https://assets.ccbp.in/frontend/react-js/appointments-app/filled-star-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/appointments-app/star-img.png'

  const onClickStar = () => {
    toggleStar(id)
  }

  return (
    <li className="each-appointment-container">
      <div className="title-star-container">
        <p className="title">{title}</p>
        <button className="star-btn" data-testid="star" type="button" onClick={onClickStar}>
          <img src={starImg} className="star-img" alt="star" />
        </button>
      </div>
      <p className="date">{formattedDate}</p>
    </li>
  )
}

export default AppointmentItem

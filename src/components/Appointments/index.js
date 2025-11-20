import {Component} from 'react'
import {v4} from 'uuid'
import {format} from 'date-fns'
import './index.css'
import AppointmentItem from '../AppointmentItem'

class Appointments extends Component {
  state = {
    appointments: [],
    title: '',
    date: '',
    starred: false,
  }

  addAppointments = event => {
    event.preventDefault()
    const {title, date} = this.state
    const formattedDate = date
      ? format(new Date(date), 'dd MMMM yyyy, EEEE')
      : ''
    const newAppointment = {
      id: v4(),
      title,
      formattedDate,
      isStarred: false,
    }
    this.setState(prevState => ({
      appointments: [...prevState.appointments, newAppointment],
      title: '',
      date: '',
    }))
  }

  changeTitle = event => {
    this.setState({title: event.target.value})
  }

  changeDate = event => {
    this.setState({date: event.target.value})
  }

  toggleStarred = () => {
    this.setState(prevstate => ({
      starred: !prevstate.starred,
    }))
  }

  toggleStar = id => {
    this.setState(prevState => ({
      appointments: prevState.appointments.map(eachItem =>
        id === eachItem.id
          ? {...eachItem, isStarred: !eachItem.isStarred}
          : eachItem,
      ),
    }))
  }

  render() {
    const {appointments, title, date, starred} = this.state
    const filteredAppointment = starred
      ? appointments.filter(eachItem => eachItem.isStarred)
      : appointments

    return (
      <div className="bg-container">
        <div className="main-container">
          <div className="input-container">
            <div>
              <h1 className="main-heading">Add Appointment</h1>
              <form className="form-container" onSubmit={this.addAppointments}>
                <label htmlFor="title" className="label">
                  TITLE
                </label>
                <input
                  onChange={this.changeTitle}
                  id="title"
                  placeholder="Title"
                  className="input-el"
                  value={title}
                />
                <label htmlFor="date" className="label">
                  DATE
                </label>
                <input
                  type="date"
                  onChange={this.changeDate}
                  id="date"
                  className="input-el"
                  value={date}
                />
                <button className="submit-btn">Add</button>
              </form>
            </div>
            <img
              src="https://assets.ccbp.in/frontend/react-js/appointments-app/appointments-img.png"
              alt="appointments"
              className="appointment-img"
            />
          </div>
          <hr className="hr-line" />
          <div className="appointment-starred-heading-container">
            <h1 className="heading">Appointments</h1>
            <button
              type="button"
              className={starred ? 'starred' : 'unstarred'}
              onClick={this.toggleStarred}
            >
              Starred
            </button>
          </div>
          <ul className="appointment-container">
            {filteredAppointment.map(eachItem => (
              <AppointmentItem
                key={eachItem.id}
                appointment={eachItem}
                toggleStar={this.toggleStar}
              />
            ))}
          </ul>
        </div>
      </div>
    )
  }
}

export default Appointments

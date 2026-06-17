import React from 'react'
import axios from 'axios'
import { toast } from 'react-toastify';


const ReminderForm = ({ getReminders, reminders, setReminders }) => {
  const [title, setTitle] = React.useState("");
  const [body, setBody] = React.useState("");
  const [urgency, setUrgency] = React.useState("S");

  const createReminder = async () => {
    if(title === "" ) {
      toast.error("Please fill Title fields!");
      return;
    }
    try {
      const { data } = await axios.post("http://localhost:8000/api/reminder/create/", {
        email: "amogh@gmail.com",
        title: title,
        body: body,
        status: urgency
      })
      toast.success("Reminder created successfully!");
      getReminders();
    } catch (err) {
      toast.error(err.message);
    }
  }
  return (
    <div className='px-3 py-3 space-y-3 flex flex-col justify-center'>
      <h1 className="text-2xl font-bold text-center">ADD A REMINDER</h1>
      <input
        type="text"
        className='inp-prm'
        placeholder='Add a title'
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <select
        className='inp-prm'
        name="Select Urgency based on following"
        id=""
        value={urgency}
        onChange={(e) => setUrgency(e.target.value)}
      >
        <option value="S">Striking</option>
        <option value="I">Important</option>
        <option value="N">Neutral</option>
      </select>
      <textarea
        name=""
        id=""
        rows={4}
        className='inp-prm'
        placeholder='Add a description (Optional)'
        value={body}
        onChange={(e) => setBody(e.target.value)}
      ></textarea>
      <button className='btn-prm' onClick={createReminder}>Create Reminder</button>
    </div>
  )
}

export default ReminderForm
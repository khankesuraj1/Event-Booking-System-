
import React, {useEffect, useState} from "react";
import axios from "axios";
import './styles.css';

function EventCard({e, onOpen}){
  const available = (e.capacity || 100) - (e.booked || 0);
  return (
    <div className="card">
      <div className="card-header">
        <h3>{e.title}</h3>
        <div className="date">{e.date}</div>
      </div>
      <p className="desc">{e.description}</p>
      <div className="card-footer">
        <div>Price: ₹{e.price}</div>
        <div>Available: {available}</div>
        <button className="btn" onClick={()=>onOpen(e)}>Details / Book</button>
      </div>
    </div>
  );
}

function Modal({open, onClose, children}){
  if(!open) return null;
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e=>e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✕</button>
        {children}
      </div>
    </div>
  );
}

export default function App(){
  const [events, setEvents] = useState([]);
  const [q, setQ] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [loading, setLoading] = useState(false);
  const [openEvent, setOpenEvent] = useState(null);
  const [bookingMsg, setBookingMsg] = useState("");

  const fetchEvents = async ()=>{
    setLoading(true);
    try{
      const res = await axios.get("http://localhost:5000/api/events", { params: { q, date: selectedDate } });
      setEvents(res.data);
    }catch(err){
      console.error(err);
      alert("Could not fetch events. Make sure backend is running on :5000");
    }finally{ setLoading(false); }
  };

  useEffect(()=>{ fetchEvents(); }, []);

  const openDetails = (e)=>{
    setOpenEvent(e);
    setBookingMsg("");
  };

  const book = async ({ eventId, name, email, tickets })=>{
    try{
      const res = await axios.post("http://localhost:5000/api/book", { eventId, name, email, tickets });
      if(res.data?.success){
        setBookingMsg("Booking confirmed! id: " + res.data.booking.id);
      } else {
        setBookingMsg("Booking failed");
      }
    }catch(err){
      console.error(err);
      setBookingMsg("Booking error: " + (err?.response?.data?.error || err.message));
    }
  };

  return (
    <div className="app">
      <header className="topbar">
        <h1>Event Lite</h1>
        <div className="searchbar">
          <input placeholder="Search events" value={q} onChange={e=>setQ(e.target.value)} />
          <input type="date" value={selectedDate} onChange={e=>setSelectedDate(e.target.value)} />
          <button className="btn" onClick={fetchEvents}>Search</button>
          <button className="btn ghost" onClick={()=>{ setQ(''); setSelectedDate(''); fetchEvents(); }}>Reset</button>
        </div>
      </header>

      <main className="container">
        {loading ? <div className="loading">Loading...</div> : null}
        <div className="grid">
          {events.map(e=>(
            <EventCard key={e.id} e={e} onOpen={openDetails} />
          ))}
        </div>
        <Modal open={!!openEvent} onClose={()=>setOpenEvent(null)}>
          {openEvent && <EventDetails event={openEvent} onBook={book} message={bookingMsg} />}
        </Modal>
      </main>

      <footer className="footer">© Event Lite</footer>
    </div>
  );
}

function EventDetails({event, onBook, message}){
  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [tickets,setTickets]=useState(1);
  const available = (event.capacity||100)-(event.booked||0);
  return (
    <div>
      <h2>{event.title}</h2>
      <div className="detail-row"><strong>Date:</strong> {event.date}</div>
      <div className="detail-row"><strong>Description:</strong> {event.description}</div>
      <div className="detail-row"><strong>Price:</strong> ₹{event.price}</div>
      <div className="detail-row"><strong>Available:</strong> {available}</div>
      <hr />
      <h3>Book Tickets</h3>
      <div className="form">
        <input placeholder="Your name" value={name} onChange={e=>setName(e.target.value)} />
        <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input type="number" min="1" max={available} value={tickets} onChange={e=>setTickets(Number(e.target.value))} />
        <button className="btn" onClick={()=>onBook({ eventId:event.id, name, email, tickets })}>Confirm Booking</button>
      </div>
      {message && <div className="booking-msg">{message}</div>}
    </div>
  );
}

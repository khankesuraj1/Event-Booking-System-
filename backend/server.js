import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";

const app = express();
app.use(cors());
app.use(express.json());

const eventsPath = path.join(process.cwd(), "events.json");
const events = JSON.parse(fs.readFileSync(eventsPath, "utf8"));

app.get("/api/events", (req, res) => {
  // simple search by q param, and filter by date
  const q = (req.query.q || "").toLowerCase();
  const date = req.query.date || "";
  let out = events.filter(e => e.title.toLowerCase().includes(q) || e.description.toLowerCase().includes(q));
  if (date) out = out.filter(e => e.date === date);
  res.json(out);
});

app.post("/api/book", (req, res) => {
  const { eventId, name, email, tickets } = req.body;
  // no DB: simulate success and return booking id + summary
  const event = events.find(e => String(e.id) === String(eventId));
  if (!event) return res.status(404).json({ error: "Event not found" });
  if ((event.capacity || 100) - (event.booked || 0) < (tickets || 1)) return res.status(400).json({ error: "Not enough seats" });
  // simulate booking (not persist)
  const booking = {
    id: "bk_" + Math.random().toString(36).slice(2,9),
    eventId,
    name,
    email,
    tickets,
    amount: (event.price || 0) * (tickets || 1),
    createdAt: new Date().toISOString()
  };
  return res.json({ success: true, booking });
});

app.get("/", (req, res) => res.send("Event-lite interactive backend"));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Backend running on port", PORT));

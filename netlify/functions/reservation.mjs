import mongoose from 'mongoose';

const reservationSchema = new mongoose.Schema({
  firstName: { type: String, required: true, minLength: 3, maxLength: 30 },
  lastName: { type: String, required: true, minLength: 3, maxLength: 30 },
  phone: { type: Number, required: true },
  email: { type: String, required: true },
  time: { type: String, required: true },
  date: { type: String, required: true },
});

const Reservation =
  mongoose.models.Reservetion || mongoose.model('Reservetion', reservationSchema);

async function connectDB() {
  if (mongoose.connection.readyState === 1) return;
  const url = Netlify.env.get('URL');
  if (!url) throw new Error('MongoDB URL environment variable (URL) is not set');
  await mongoose.connect(url);
}

export default async (req) => {
  if (req.method !== 'POST') {
    return Response.json({ success: false, message: 'Method not allowed' }, { status: 405 });
  }

  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ success: false, message: 'Invalid request body' }, { status: 400 });
  }

  const { firstName, lastName, phone, email, time, date } = body;

  if (!firstName || !lastName || !phone || !email || !time || !date) {
    return Response.json({ success: false, message: 'Please fill all fields' }, { status: 400 });
  }

  try {
    await connectDB();
    await Reservation.create({ firstName, lastName, phone, email, time, date });
    return Response.json({ success: true, message: 'Reservation Done' });
  } catch (error) {
    console.error('Reservation error:', error);
    return Response.json({ success: false, message: 'Internal server error' }, { status: 500 });
  }
};

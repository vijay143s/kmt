import express, { Request, Response } from 'express';
import Contact from '../models/Contact';

const router = express.Router();

router.post('/', async (req: Request, res: Response) => {
  try {
    const { name, email, phone, services, message } = req.body;
    
    const newContact = new Contact({
      name,
      email,
      phone,
      services,
      message,
    });
    
    await newContact.save();
    res.status(201).json({ message: 'Thank you! Your message has been received.' });
  } catch (error) {
    console.error('Error saving contact request:', error);
    res.status(500).json({ message: 'Failed to submit request. Please try again later.' });
  }
});

// Admin Route to fetch all inquiries
router.get('/admin', async (req: Request, res: Response) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.status(200).json(contacts);
  } catch (error) {
    console.error('Error fetching contacts:', error);
    res.status(500).json({ message: 'Failed to fetch contacts.' });
  }
});

export default router;

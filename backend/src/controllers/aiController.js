const db = require('../config/db');

// 6.1 Receive Data from AI (Webhook)
exports.handleWebhook = async (req, res) => {
    const { transcript, guest_voice_id, parsed_data } = req.body;

    // Validate inputs
    if (!parsed_data) {
        return res.status(400).json({ message: 'Missing parsed_data' });
    }

    try {
        console.log('Received Webhook from AI:', parsed_data);

        // Example logic: AI says "Guest wants to check out"
        // We might trigger a logic flow here. 
        // For MVP, we'll log it and return a mock action.

        // In a real scenario, we might create a booking if the intent is 'BOOK_ROOM'
        // or update a room status.

        res.json({ action: "ACKNOWLEDGED", message: "Data received", processed: true });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

// 6.2 Parse Intent (Proxy to AI Engine or Internal Logic)
exports.parseIntent = async (req, res) => {
    const { transcript } = req.body;

    if (!transcript) {
        return res.status(400).json({ message: 'Transcript is required' });
    }

    // In a microservices architecture, this Node.js backend might 
    // forward this request to the Python AI Service.
    // For now, let's mock the response as if the AI Service returned it.
    // OR we could make an HTTP request to the Python service (port 5000) here.

    // Mock response matching API Spec
    res.json({
        intent: "BOOK_ROOM", // Mocked intent
        entities: {
            room_type: "Deluxe",
            date: "2024-03-12", // Mocked date
            original_text: transcript
        },
        confidence: 0.95
    });
};

// 6.3 Context Memory
exports.getContext = async (req, res) => {
    const { guest_id } = req.params;

    try {
        // Fetch guest history/preferences from DB
        const result = await db.query('SELECT * FROM guests WHERE guest_id = $1', [guest_id]);

        if (result.rows.length === 0) {
            return res.status(404).json({ message: 'Guest not found' });
        }

        // Return relevant context for the AI
        res.json({
            guest_name: result.rows[0].full_name,
            last_stay: "2023-12-01", // Mocked
            preferences: ["High Floor", "Extra Pillows"] // Mocked
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
};

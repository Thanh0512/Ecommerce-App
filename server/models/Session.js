const mongoose = require('mongoose')

const SessionSchema = new mongoose.Schema({
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    messages: [{
        sender: { type: String, enum: ["user", "system"], required: true },
        content: { type: String, required: true },
        timestamp: { type: Date, default: Date.now }
    }],
    endedAt: { type: Date }
}, { timestamps: true })

module.exports = mongoose.model("Session", SessionSchema);
const mongoose = require('mongoose');

const historyEntrySchema = new mongoose.Schema(
    {
        changedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        field: { type: String, required: true },
        oldValue: { type: String },
        newValue: { type: String },
        changedAt: { type: Date, default: Date.now },
    },
    { _id: false }
);

const ticketSchema = new mongoose.Schema(
    {
        title: { type: String, required: true, trim: true },
        description: { type: String, trim: true },
        type: { type: String, enum: ['story', 'bug', 'feature'], default: 'story' },
        status: { type: String, enum: ['todo', 'in-progress', 'done'], default: 'todo' },
        priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
        project: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
        reporter: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        assignee: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
        history: [historyEntrySchema],
    },
    { timestamps: true }
);

module.exports = mongoose.model('Ticket', ticketSchema);

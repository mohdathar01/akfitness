import mongoose from 'mongoose'

const paymentSchema = new mongoose.Schema(
  {
    receiptNo: { type: String, unique: true }, // RCPT-00001
    member: { type: mongoose.Schema.Types.ObjectId, ref: 'Member', required: true, index: true },
    plan: { type: mongoose.Schema.Types.ObjectId, ref: 'Plan' },
    planName: { type: String, default: '' },
    amount: { type: Number, required: true, min: 0 },
    method: { type: String, enum: ['cash', 'upi', 'card', 'bank'], default: 'cash' },
    paidOn: { type: Date, default: Date.now, index: true },
    periodStart: Date,
    periodEnd: Date,
    note: { type: String, trim: true, maxlength: 300, default: '' },
    recordedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'Admin' },
  },
  { timestamps: true },
)

export default mongoose.model('Payment', paymentSchema)

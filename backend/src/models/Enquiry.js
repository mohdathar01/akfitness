import mongoose from 'mongoose'

const enquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    phone: { type: String, required: true, trim: true, maxlength: 20 },
    interest: { type: String, trim: true, maxlength: 80, default: '' },
    message: { type: String, trim: true, maxlength: 1000, default: '' },
    status: { type: String, enum: ['new', 'contacted', 'joined', 'closed'], default: 'new', index: true },
    source: { type: String, default: 'website' },
  },
  { timestamps: true },
)

export default mongoose.model('Enquiry', enquirySchema)

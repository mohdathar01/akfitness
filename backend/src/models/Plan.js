import mongoose from 'mongoose'

const planSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 60 },
    durationMonths: { type: Number, required: true, min: 1, max: 60 },
    price: { type: Number, required: true, min: 0 },
    tagline: { type: String, trim: true, maxlength: 140, default: '' },
    featured: { type: Boolean, default: false },
    active: { type: Boolean, default: true },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true },
)

export default mongoose.model('Plan', planSchema)

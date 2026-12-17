import mongoose from 'mongoose'

const DAY = 24 * 60 * 60 * 1000
export const EXPIRING_DAYS = 7

const memberSchema = new mongoose.Schema(
  {
    memberId: { type: String, unique: true }, // AKF-0001
    name: { type: String, required: true, trim: true, maxlength: 80 },
    phone: { type: String, required: true, trim: true, index: true },
    email: { type: String, trim: true, lowercase: true, default: '' },
    gender: { type: String, enum: ['male', 'female', 'other'], required: true },
    dob: Date,
    address: { type: String, trim: true, maxlength: 250, default: '' },
    emergencyContact: { type: String, trim: true, maxlength: 80, default: '' },
    personalTraining: { type: Boolean, default: false },
    notes: { type: String, trim: true, maxlength: 1000, default: '' },

    // Current membership
    plan: { type: mongoose.Schema.Types.ObjectId, ref: 'Plan' },
    planName: { type: String, default: '' },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true, index: true },
    joinDate: { type: Date, default: Date.now },
  },
  { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } },
)

memberSchema.virtual('status').get(function () {
  const left = this.endDate - Date.now()
  if (left < 0) return 'expired'
  if (left <= EXPIRING_DAYS * DAY) return 'expiring'
  return 'active'
})

memberSchema.virtual('daysLeft').get(function () {
  return Math.ceil((this.endDate - Date.now()) / DAY)
})


export default mongoose.model('Member', memberSchema)

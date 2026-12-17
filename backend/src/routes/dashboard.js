import { Router } from 'express'
import Member, { EXPIRING_DAYS } from '../models/Member.js'
import Payment from '../models/Payment.js'
import Enquiry from '../models/Enquiry.js'

const router = Router()
const DAY = 24 * 60 * 60 * 1000

router.get('/', async (_req, res) => {
  const now = new Date()
  const soon = new Date(now.getTime() + EXPIRING_DAYS * DAY)
  const monthStart = new Date(now.getFullYear(), now.getMonth(), 1)
  const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1)
  const sixMonthsAgo = new Date(now.getFullYear(), now.getMonth() - 5, 1)

  const sumBetween = (from, to) =>
    Payment.aggregate([
      { $match: { paidOn: { $gte: from, $lt: to } } },
      { $group: { _id: null, amount: { $sum: '$amount' }, count: { $sum: 1 } } },
    ]).then((r) => r[0] || { amount: 0, count: 0 })

  const [
    totalMembers,
    activeMembers,
    expiringCount,
    newThisMonth,
    genderSplit,
    thisMonth,
    lastMonth,
    monthly,
    newEnquiries,
    expiringSoon,
    recentlyExpired,
    recentPayments,
  ] = await Promise.all([
    Member.countDocuments(),
    Member.countDocuments({ endDate: { $gte: now } }),
    Member.countDocuments({ endDate: { $gte: now, $lte: soon } }),
    Member.countDocuments({ joinDate: { $gte: monthStart } }),
    Member.aggregate([{ $match: { endDate: { $gte: now } } }, { $group: { _id: '$gender', count: { $sum: 1 } } }]),
    sumBetween(monthStart, new Date(now.getFullYear(), now.getMonth() + 1, 1)),
    sumBetween(lastMonthStart, monthStart),
    Payment.aggregate([
      { $match: { paidOn: { $gte: sixMonthsAgo } } },
      {
        $group: {
          _id: { y: { $year: { date: '$paidOn', timezone: 'Asia/Kolkata' } }, m: { $month: { date: '$paidOn', timezone: 'Asia/Kolkata' } } },
          amount: { $sum: '$amount' },
        },
      },
    ]),
    Enquiry.countDocuments({ status: 'new' }),
    Member.find({ endDate: { $gte: now, $lte: soon } }).sort({ endDate: 1 }).limit(8),
    Member.find({ endDate: { $lt: now, $gte: new Date(now.getTime() - 30 * DAY) } }).sort({ endDate: -1 }).limit(8),
    Payment.find().sort({ paidOn: -1 }).limit(8).populate('member', 'name memberId'),
  ])

  // Fill all 6 months, even those without payments.
  const revenueByMonth = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - 5 + i, 1)
    const hit = monthly.find((r) => r._id.y === d.getFullYear() && r._id.m === d.getMonth() + 1)
    return { month: d.toLocaleString('en-IN', { month: 'short' }), year: d.getFullYear(), amount: hit?.amount || 0 }
  })

  res.json({
    members: {
      total: totalMembers,
      active: activeMembers,
      expired: totalMembers - activeMembers,
      expiring: expiringCount,
      newThisMonth,
      gender: Object.fromEntries(genderSplit.map((g) => [g._id, g.count])),
    },
    revenue: { thisMonth: thisMonth.amount, paymentsThisMonth: thisMonth.count, lastMonth: lastMonth.amount, byMonth: revenueByMonth },
    enquiries: { new: newEnquiries },
    expiringSoon,
    recentlyExpired,
    recentPayments,
  })
})

export default router

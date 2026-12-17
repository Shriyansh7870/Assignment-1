/* Demo data for the sidebar pages that aren't in the design file. */
export const SECTIONS = {
  messages: {
    subtitle: 'Conversations with your fans and brands.',
    stats: [['Unread', '2'], ['Open conversations', '28'], ['Avg. reply time', '2h']],
    title: 'Inbox',
    columns: ['From', 'Message', 'Received', 'Status'],
    rows: [
      ['Priya Sharma', 'Can we talk about morning routines too?', '10 min ago', 'Unread'],
      ['Zomato', 'Sharing the campaign brief for next month.', '1h ago', 'Unread'],
      ['Rohan Mehta', 'Loved the last reel!', '3h ago', 'Replied'],
      ['Sneha Kapoor', 'Just joined the Inner Circle.', 'Yesterday', 'Replied'],
      ['Arjun Nair', 'Thanks for the session.', 'Mon', 'Replied'],
    ],
  },
  analytics: {
    subtitle: 'How your page performed in the last 7 days.',
    stats: [['Page views', '8,420'], ['Link clicks', '1,960'], ['Followers', '12,480'], ['Booking rate', '4.2%']],
    chart: {
      title: 'Page views by day',
      data: [['Mon', 940], ['Tue', 1180], ['Wed', 870], ['Thu', 1320], ['Fri', 1610], ['Sat', 1450], ['Sun', 1050]],
    },
    title: 'Top posts',
    columns: ['Post', 'Views', 'Likes', 'Comments'],
    rows: [
      ['Sunday market haul', '3,120', '412', '38'],
      ['Studio shoot', '2,040', '248', '21'],
      ['Three things about teaching yoga', '1,775', '305', '54'],
    ],
  },
  brands: {
    subtitle: 'Brand enquiries and ongoing collaborations.',
    stats: [['New enquiries', '3'], ['Active deals', '2'], ['Deal value', '₹68,000']],
    title: 'Collaborations',
    columns: ['Brand', 'Deliverable', 'Budget', 'Status'],
    rows: [
      ['Zomato', '2 reels + 1 story', '₹25,000', 'New'],
      ['Lenskart', '1 reel', '₹18,000', 'New'],
      ['boAt', '3 stories', '₹12,000', 'New'],
      ['Mamaearth', '1 reel + 1 call', '₹30,000', 'Active'],
      ['Decathlon', 'Live session', '₹38,000', 'Active'],
    ],
  },
  dm: {
    subtitle: 'Automatic replies to common messages.',
    stats: [['Active automations', '3'], ['DMs sent', '1,284'], ['Click rate', '31%']],
    title: 'Automations',
    columns: ['Keyword', 'Reply', 'Sent', 'Status'],
    rows: [
      ['YOGA', 'Sends the free beginner guide', '640', 'Active'],
      ['BOOK', 'Sends your booking link', '421', 'Active'],
      ['RECIPE', 'Sends the salad bowl recipe', '223', 'Active'],
      ['RETREAT', 'Collects a waitlist email', '0', 'Paused'],
    ],
  },
  scheduling: {
    subtitle: 'Posts queued for publishing.',
    stats: [['Scheduled', '4'], ['Drafts', '1'], ['Published this month', '17']],
    title: 'Queue',
    columns: ['Post', 'Audience', 'Publishes', 'Status'],
    rows: [
      ['5-minute desk stretch', 'Public', 'Wed, Oct 7 · 9:00 AM', 'Scheduled'],
      ['Weekly meal prep', 'Members', 'Thu, Oct 8 · 6:00 PM', 'Scheduled'],
      ['Live Q&A reminder', 'Public', 'Fri, Oct 9 · 10:00 AM', 'Scheduled'],
      ['Slow morning routine', 'Members', 'Sat, Oct 10 · 8:00 AM', 'Scheduled'],
      ['Travel diary', 'Public', 'Not set', 'Draft'],
    ],
  },
  wallet: {
    subtitle: 'Your balance, payouts and recent payments.',
    stats: [['Available balance', '₹32,750'], ['Pending', '₹8,400'], ['Earned this month', '₹86,400']],
    title: 'Transactions',
    columns: ['Description', 'Date', 'Amount', 'Status'],
    rows: [
      ['Video call · Kabir Singh', 'Oct 5', '+ ₹1,500', 'Pending'],
      ['Inner Circle · Sneha Kapoor', 'Oct 5', '+ ₹599', 'Paid'],
      ['Payout to bank account', 'Oct 3', '− ₹40,000', 'Paid'],
      ['Brand deal · Mamaearth', 'Oct 2', '+ ₹30,000', 'Paid'],
      ['Community · Arjun Nair', 'Oct 1', '+ ₹199', 'Paid'],
    ],
  },
  learn: {
    subtitle: 'Short courses to help you grow and earn more.',
    stats: [['Courses completed', '2'], ['In progress', '1'], ['Rewards earned', '₹500']],
    title: 'Courses',
    columns: ['Course', 'Length', 'Reward', 'Status'],
    rows: [
      ['Pricing your 1:1 calls', '20 min', '₹250', 'Completed'],
      ['Working with brands', '35 min', '₹250', 'Completed'],
      ['Growing a paid community', '45 min', '₹400', 'In progress'],
      ['Short video basics', '30 min', '₹300', 'Not started'],
    ],
  },
}

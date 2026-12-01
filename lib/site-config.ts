export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://portfolio-final-z5qr.onrender.com'

// Get a free instant access key at https://web3forms.com (enter your email and paste the key here
// or set NEXT_PUBLIC_WEB3FORMS_KEY in Render Environment Variables)
export const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || ''

export const OWNER = {
  name: 'Mohamed Amine Nasfi',
  email: 'medaminenasfy@gmail.com',
  phone: '+216 27 711 810',
  phoneHref: 'tel:+21627711810',
  location: 'Gabes, Tunisia',
  github: 'https://github.com/medaminenasfi',
  linkedin: 'https://www.linkedin.com/in/mohamedaminenasfi',
  upwork: 'https://www.upwork.com/',
} as const

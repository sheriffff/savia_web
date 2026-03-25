const phone = '+573150215241'
const phoneDisplay = '+57 315 021 5241'
const email = 'savia.inteligencia.artificial@gmail.com'
const city = 'Cali, Colombia'
const region = 'América Latina'

export const contact = {
  phone: {
    raw: phone,
    display: phoneDisplay,
    href: `tel:${phone}`,
    whatsapp: `https://wa.me/${phone}`,
  },
  email: {
    address: email,
    href: `mailto:${email}`,
  },
  location: {
    city,
    region,
  },
}

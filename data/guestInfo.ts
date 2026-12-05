import { Bilingual } from '@/types/blog';

/**
 * Guest-facing information: house rules, "good to know" notes, and the pages
 * linked from Hospitable's guest resources (/guidebook, /rental-agreement,
 * /extras). One source for every page that shows them.
 *
 * Text supports **bold** and [links](/path) (see components/blog/InlineText).
 */

export const CHECK_IN_TIME: Bilingual = { en: '3:00 PM', es: '3:00 PM' };
export const CHECK_OUT_TIME: Bilingual = { en: '11:00 AM', es: '11:00 AM' };
export const QUIET_HOURS: Bilingual = { en: '10:00 PM to 8:00 AM', es: '10:00 PM a 8:00 AM' };

export const HOUSE_RULES: { emoji: string; text: Bilingual }[] = [
  { emoji: '🚭', text: { en: 'No smoking anywhere on the property.', es: 'No se permite fumar en ninguna parte de la propiedad.' } },
  { emoji: '🎉', text: { en: 'No parties or large gatherings.', es: 'No se permiten fiestas ni reuniones numerosas.' } },
  {
    emoji: '🌙',
    text: {
      en: `Quiet hours from ${QUIET_HOURS.en}. The hosts live on the property.`,
      es: `Horario de silencio de ${QUIET_HOURS.es}. Los anfitriones viven en la propiedad.`,
    },
  },
  {
    emoji: '👥',
    text: {
      en: 'Only the guests on your booking may stay. Additional guests or visitors must be agreed with us in advance.',
      es: 'Solo pueden hospedarse las personas de tu reserva. Huéspedes o visitas adicionales deben acordarse con nosotros antes.',
    },
  },
  {
    emoji: '🐕',
    text: {
      en: 'Pets are allowed only with our approval before booking.',
      es: 'Las mascotas solo se permiten con nuestra aprobación antes de reservar.',
    },
  },
  {
    emoji: '🌿',
    text: {
      en: 'Be respectful of the hosts, other guests, the animals and wildlife, and their space.',
      es: 'Sé respetuoso con los anfitriones, otros huéspedes, los animales, la fauna y sus espacios.',
    },
  },
  { emoji: '📷', text: { en: 'There is a security camera at the front gate.', es: 'Hay una cámara de seguridad en la puerta principal.' } },
];

export const GOOD_TO_KNOW: { emoji: string; text: Bilingual }[] = [
  {
    emoji: '🅿️',
    text: {
      en: 'Rentals are private, but the parking area is shared. The office space (12 ft from Bungalow 1) is home to one of the hosts.',
      es: 'Los alojamientos son privados, pero el estacionamiento es compartido. La oficina (a 4 m del Bungalow 1) es el hogar de uno de los anfitriones.',
    },
  },
  {
    emoji: '🐾',
    text: {
      en: 'Two cats and one small French poodle live on the property and roam freely, but never enter the rentals. Please treat them kindly.',
      es: 'Dos gatos y un pequeño caniche francés viven en la propiedad y andan libres, pero nunca entran a los alojamientos. Por favor trátalos con cariño.',
    },
  },
  {
    emoji: '🦎',
    text: {
      en: 'Local wildlife includes squirrels, occasional possums, frogs, lizards and harmless spiders. Please respect them.',
      es: 'La fauna local incluye ardillas, tlacuaches ocasionales, ranas, lagartijas y arañas inofensivas. Por favor respétalas.',
    },
  },
  {
    emoji: '🏡',
    text: {
      en: 'When booking the entire house, both hosts and all pets vacate for the full duration of your stay.',
      es: 'Al rentar la casa completa, ambos anfitriones y todas las mascotas desalojan durante toda tu estancia.',
    },
  },
];

export type GuestBlock = { type: 'paragraph'; text: Bilingual } | { type: 'list'; items: Bilingual[] };

export interface GuestSection {
  /** Anchor for the table of contents, e.g. #arrival */
  id: string;
  heading: Bilingual;
  blocks: GuestBlock[];
}

export interface GuestPage {
  eyebrow: Bilingual;
  title: Bilingual;
  intro: Bilingual;
  /** YYYY-MM-DD, shown as "Last updated". */
  updated: string;
  sections: GuestSection[];
}

const p = (en: string, es: string): GuestBlock => ({ type: 'paragraph', text: { en, es } });
const list = (...items: [string, string][]): GuestBlock => ({ type: 'list', items: items.map(([en, es]) => ({ en, es })) });
const rules = (): GuestBlock => ({ type: 'list', items: HOUSE_RULES.map((r) => r.text) });
const notes = (): GuestBlock => ({ type: 'list', items: GOOD_TO_KNOW.map((n) => n.text) });

/** /guidebook: everything a short-term guest needs during the stay. Hospitable's %guidebook%. */
export const GUIDEBOOK: GuestPage = {
  eyebrow: { en: 'Guest guidebook', es: 'Guía para huéspedes' },
  title: { en: 'Welcome to La Casa Oaxaca', es: 'Bienvenido a La Casa Oaxaca' },
  intro: {
    en: "Everything you need for your stay in San Felipe del Agua, in one place. Keep this page handy, and message us any time if something isn't clear.",
    es: 'Todo lo que necesitas para tu estancia en San Felipe del Agua, en un solo lugar. Ten esta página a la mano y escríbenos cuando quieras si algo no queda claro.',
  },
  updated: '2026-12-04',
  sections: [
    {
      id: 'arrival',
      heading: { en: 'Arrival and check-in', es: 'Llegada y check-in' },
      blocks: [
        list(
          [`**Check-in:** from ${CHECK_IN_TIME.en} on your arrival day.`, `**Check-in:** a partir de las ${CHECK_IN_TIME.es} del día de llegada.`],
          ['**Door code:** we send you a personal door code before you arrive. It works from check-in time on your arrival day until check-out time on your departure day.', '**Código de acceso:** te enviamos un código personal antes de tu llegada. Funciona desde la hora de check-in del día de llegada hasta la hora de check-out del día de salida.'],
          ['**Contactless entry:** there are no keys to collect. Enter your code on the keypad.', '**Entrada sin contacto:** no hay llaves que recoger. Ingresa tu código en el teclado.'],
          ['**Parking:** private parking for up to 7 vehicles. The parking area is shared with the other rentals and the hosts.', '**Estacionamiento:** privado, para hasta 7 vehículos. El área es compartida con los demás alojamientos y los anfitriones.'],
          ['**Directions:** the address and directions come with your booking confirmation.', '**Cómo llegar:** la dirección y las indicaciones vienen con la confirmación de tu reserva.'],
        ),
        p(
          'Flying in? The airport is 25–35 minutes away, and you can [book a private airport pickup](/rides?book=airport) before you travel.',
          '¿Llegas en avión? El aeropuerto está a 25–35 minutos, y puedes [reservar un traslado privado desde el aeropuerto](/rides?book=airport) antes de viajar.',
        ),
      ],
    },
    {
      id: 'your-stay',
      heading: { en: 'During your stay', es: 'Durante tu estancia' },
      blocks: [
        list(
          ['**Wi-Fi:** we send the network name and password with your door code.', '**Wi-Fi:** te enviamos el nombre de la red y la contraseña junto con tu código de acceso.'],
          ['**Drinking water:** the property has an ozone filtration system for purified drinking water. Ask us where to fill up if you\'re not sure.', '**Agua para beber:** la propiedad tiene un sistema de filtrado con ozono para agua purificada. Pregúntanos dónde llenar si no estás seguro.'],
          ['**Mosquitoes:** every bed has a mosquito net, and our water storage is treated year-round.', '**Mosquitos:** cada cama tiene mosquitero, y el agua almacenada se trata todo el año.'],
          ['**In each unit:** a mini-fridge and an electric grill.', '**En cada alojamiento:** un minirefrigerador y una parrilla eléctrica.'],
          ['**Gardens:** the fruit orchard (mango, guava, avocado and lemon) and landscaped terraces are yours to enjoy.', '**Jardines:** el huerto (mango, guayaba, aguacate y limón) y las terrazas están para que los disfrutes.'],
        ),
      ],
    },
    {
      id: 'guest-portal',
      heading: { en: 'Your guest portal', es: 'Tu portal de huésped' },
      blocks: [
        p(
          'Direct-booking guests can log in to the [guest portal](/portal) with their door code and password, or their email or phone. From there you can:',
          'Los huéspedes con reserva directa pueden entrar al [portal de huésped](/portal) con su código de acceso y contraseña, o con su correo o teléfono. Desde ahí puedes:',
        ),
        list(
          ['Request cleaning or report something that needs fixing.', 'Solicitar limpieza o reportar algo que necesite reparación.'],
          ['Book a ride, including airport pickup.', 'Reservar un traslado, incluido el del aeropuerto.'],
          ['Ask to extend your stay.', 'Pedir extender tu estancia.'],
          ['Leave a review after your stay.', 'Dejar una reseña después de tu estancia.'],
        ),
        p(
          'Booked on Airbnb or Vrbo? Just message us there for any of these.',
          '¿Reservaste en Airbnb o Vrbo? Escríbenos por ahí para cualquiera de estas cosas.',
        ),
      ],
    },
    {
      id: 'house-rules',
      heading: { en: 'House rules', es: 'Reglas de la casa' },
      blocks: [rules()],
    },
    {
      id: 'good-to-know',
      heading: { en: 'Good to know', es: 'Bueno saber' },
      blocks: [notes()],
    },
    {
      id: 'explore',
      heading: { en: 'Getting around and things to do', es: 'Cómo moverte y qué hacer' },
      blocks: [
        p(
          'San Felipe del Agua is on the green, northern edge of Oaxaca city, at the foot of the mountains. Downtown and the Zócalo are about 12–25 minutes away by car.',
          'San Felipe del Agua está en la orilla norte y verde de la ciudad de Oaxaca, al pie de las montañas. El centro y el Zócalo están a unos 12–25 minutos en auto.',
        ),
        list(
          ['**Private rides:** to the Zócalo, Monte Albán, Atzompa, Hierve el Agua and more, with prices shown up front. [See all rides](/rides).', '**Traslados privados:** al Zócalo, Monte Albán, Atzompa, Hierve el Agua y más, con precios a la vista. [Ver todos los traslados](/rides).'],
          ['**Atzompa + Monte Albán tour:** two archaeological sites and a lunch stop in about 3 hours. [Book the tour](/rides?book=atzompa_monte_alban).', '**Tour Atzompa + Monte Albán:** dos zonas arqueológicas y una parada para comer en unas 3 horas. [Reserva el tour](/rides?book=atzompa_monte_alban).'],
          ['**Ideas from our blog:** quiet places we love, like [Llano Grande](/blog/llano-grande) and [Atzompa](/blog/atzompa). [Read the blog](/blog).', '**Ideas de nuestro blog:** lugares tranquilos que nos gustan, como [Llano Grande](/blog/llano-grande) y [Atzompa](/blog/atzompa). [Lee el blog](/blog).'],
        ),
      ],
    },
    {
      id: 'help',
      heading: { en: 'Help and emergencies', es: 'Ayuda y emergencias' },
      blocks: [
        list(
          ['**Questions or problems:** message us through your booking platform, the [guest portal](/portal), or our [contact page](/contact).', '**Dudas o problemas:** escríbenos por tu plataforma de reserva, el [portal de huésped](/portal) o nuestra [página de contacto](/contact).'],
          ['**Emergencies in Mexico:** call **911** for police, ambulance or fire, then let us know.', '**Emergencias en México:** llama al **911** para policía, ambulancia o bomberos, y luego avísanos.'],
        ),
      ],
    },
    {
      id: 'checkout',
      heading: { en: 'Check-out', es: 'Check-out' },
      blocks: [
        list(
          [`**Check-out:** by ${CHECK_OUT_TIME.en} on your departure day. Your door code stops working at that time.`, `**Check-out:** antes de las ${CHECK_OUT_TIME.es} del día de salida. Tu código deja de funcionar a esa hora.`],
          ['**Before you go:** close the windows, turn off the lights and the grill, and take all your belongings. There are no keys to return.', '**Antes de irte:** cierra las ventanas, apaga las luces y la parrilla, y llévate todas tus cosas. No hay llaves que devolver.'],
          ['**Need more time?** Ask us about a late check-out or [extending your stay](/portal); we\'ll say yes whenever the calendar allows.', '**¿Necesitas más tiempo?** Pregúntanos por un check-out tardío o por [extender tu estancia](/portal); te diremos que sí siempre que el calendario lo permita.'],
        ),
        p('Thank you for staying with us. ¡Buen viaje!', 'Gracias por hospedarte con nosotros. ¡Buen viaje!'),
      ],
    },
  ],
};

/** /rental-agreement: terms for short-term stays. Hospitable's %rental_agreement%. */
export const RENTAL_AGREEMENT: GuestPage = {
  eyebrow: { en: 'Rental agreement', es: 'Contrato de hospedaje' },
  title: { en: 'Short-term rental agreement', es: 'Contrato de hospedaje de corta estancia' },
  intro: {
    en: 'These terms apply to every nightly stay at La Casa Oaxaca, however you booked (on this website, Airbnb or Vrbo). By completing your booking or checking in, you agree to them. Monthly and yearly leases have their own written contract.',
    es: 'Estos términos aplican a toda estancia por noche en La Casa Oaxaca, sin importar cómo reservaste (en este sitio, Airbnb o Vrbo). Al completar tu reserva o hacer check-in, los aceptas. Los arrendamientos mensuales y anuales tienen su propio contrato por escrito.',
  },
  updated: '2026-12-04',
  sections: [
    {
      id: 'stay',
      heading: { en: '1. Your stay', es: '1. Tu estancia' },
      blocks: [
        list(
          ['The stay covers the unit, dates and number of guests on your booking confirmation.', 'La estancia comprende el alojamiento, las fechas y el número de huéspedes de tu confirmación de reserva.'],
          [`Check-in is from ${CHECK_IN_TIME.en} and check-out is by ${CHECK_OUT_TIME.en}, Oaxaca time. Early check-in or late check-out only by prior agreement.`, `El check-in es a partir de las ${CHECK_IN_TIME.es} y el check-out antes de las ${CHECK_OUT_TIME.es}, hora de Oaxaca. Check-in temprano o check-out tardío solo con acuerdo previo.`],
          ['Your door code is personal. Don\'t share it with anyone who isn\'t on your booking.', 'Tu código de acceso es personal. No lo compartas con nadie que no esté en tu reserva.'],
        ),
      ],
    },
    {
      id: 'occupancy',
      heading: { en: '2. Guests, visitors and pets', es: '2. Huéspedes, visitas y mascotas' },
      blocks: [
        list(
          ['Only the guests on your booking may stay overnight, up to the unit\'s maximum occupancy.', 'Solo pueden pernoctar los huéspedes de tu reserva, hasta la capacidad máxima del alojamiento.'],
          ['Additional guests or daytime visitors must be agreed with us in advance.', 'Huéspedes adicionales o visitas durante el día deben acordarse con nosotros antes.'],
          ['Pets are allowed only with our written approval before booking.', 'Las mascotas solo se permiten con nuestra aprobación por escrito antes de reservar.'],
        ),
      ],
    },
    {
      id: 'rules',
      heading: { en: '3. House rules', es: '3. Reglas de la casa' },
      blocks: [
        rules(),
        p(
          'Serious or repeated breaches of these rules, or behavior that puts people, animals or the property at risk, may lead us to end the stay early.',
          'Las faltas graves o repetidas a estas reglas, o conductas que pongan en riesgo a personas, animales o la propiedad, pueden llevarnos a terminar la estancia de forma anticipada.',
        ),
      ],
    },
    {
      id: 'payment',
      heading: { en: '4. Payment and cancellation', es: '4. Pago y cancelación' },
      blocks: [
        list(
          ['**Airbnb and Vrbo bookings:** payment, cancellation and refunds follow that platform\'s terms and the cancellation policy shown on your booking.', '**Reservas en Airbnb y Vrbo:** el pago, la cancelación y los reembolsos siguen los términos de esa plataforma y la política de cancelación de tu reserva.'],
          ['**Direct bookings (this website):** the full price is paid by card at booking.', '**Reservas directas (este sitio):** el precio total se paga con tarjeta al reservar.'],
          ['**Direct-booking cancellations:** a **full refund** if you cancel at least **5 days before check-in**. After that, the nights booked are not refunded.', '**Cancelación de reservas directas:** **reembolso total** si cancelas al menos **5 días antes del check-in**. Después de eso, las noches reservadas no se reembolsan.'],
          ['To cancel a direct booking, use the [guest portal](/portal) or [contact us](/contact). Refunds go back to the card you paid with; your bank may take 5–10 business days to show them.', 'Para cancelar una reserva directa, usa el [portal de huésped](/portal) o [contáctanos](/contact). Los reembolsos regresan a la tarjeta con la que pagaste; tu banco puede tardar 5–10 días hábiles en reflejarlos.'],
          ['If we ever have to cancel your stay, you get a full refund.', 'Si alguna vez tenemos que cancelar tu estancia, recibes un reembolso total.'],
        ),
      ],
    },
    {
      id: 'care',
      heading: { en: '5. Care of the property', es: '5. Cuidado de la propiedad' },
      blocks: [
        list(
          ['Please treat the unit, gardens and shared areas with care, and tell us promptly about anything broken or not working.', 'Por favor cuida el alojamiento, los jardines y las áreas comunes, y avísanos pronto de cualquier cosa rota o que no funcione.'],
          ['You\'re responsible for damage beyond normal wear and tear caused during your stay by you or your visitors. We\'ll show you the damage and agree the cost with you; for Airbnb and Vrbo bookings, through that platform\'s resolution process.', 'Eres responsable de los daños, más allá del desgaste normal, causados durante tu estancia por ti o tus visitas. Te mostraremos el daño y acordaremos el costo contigo; en reservas de Airbnb y Vrbo, mediante el proceso de resolución de esa plataforma.'],
          ['We may enter the unit for urgent repairs or emergencies, or at a time agreed with you for cleaning or maintenance.', 'Podemos entrar al alojamiento para reparaciones urgentes o emergencias, o en un horario acordado contigo para limpieza o mantenimiento.'],
        ),
      ],
    },
    {
      id: 'safety',
      heading: { en: '6. Safety and belongings', es: '6. Seguridad y pertenencias' },
      blocks: [
        list(
          ['There is a security camera at the front gate.', 'Hay una cámara de seguridad en la puerta principal.'],
          ['Keep your door code private and the gate closed behind you.', 'Mantén tu código en privado y la puerta principal cerrada al pasar.'],
          ['Please look after your personal belongings. We aren\'t responsible for their loss or damage, except where caused by our own negligence.', 'Por favor cuida tus pertenencias. No somos responsables de su pérdida o daño, salvo que se deba a nuestra negligencia.'],
          ['In an emergency, call **911** and then let us know.', 'En una emergencia, llama al **911** y luego avísanos.'],
        ),
      ],
    },
    {
      id: 'general',
      heading: { en: '7. General', es: '7. Generales' },
      blocks: [
        list(
          ['This agreement is governed by the laws of Mexico.', 'Este contrato se rige por las leyes de México.'],
          ['We may update these terms; the version on this page when you booked applies to your stay.', 'Podemos actualizar estos términos; a tu estancia le aplica la versión publicada en esta página cuando reservaste.'],
          ['Questions? [Contact us](/contact) before you book.', '¿Dudas? [Contáctanos](/contact) antes de reservar.'],
        ),
      ],
    },
  ],
};

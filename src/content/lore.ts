/**
 * Shape of the lore shown on the splash page, plus the default (in-character)
 * copy. The same defaults seed the Payload admin fields and act as a fallback
 * when the CMS has not been filled in yet.
 */

export type CreedItem = { title: string; text: string }
export type RankItem = { title: string; role: string; description: string }
export type ReachItem = { name: string; region: string; description: string }

export type Lore = {
  hero: { eyebrow: string; title: string; tagline: string }
  creed: CreedItem[]
  hierarchy: RankItem[]
  reach: ReachItem[]
  closing: { quote: string; attribution: string }
  recruitment: { heading: string; text: string; contactLabel: string; contactValue: string }
}

export const defaultLore: Lore = {
  hero: {
    eyebrow: 'Tirisfal Glades · Year 25',
    title: 'The Order of the Scarlet Rose',
    tagline:
      'Beauty is the Light made visible. What is ugly, we unmake. What is precious, we keep.',
  },
  creed: [
    {
      title: 'Beauty Is Proof',
      text: 'The Light reveals itself in grace and form. Rot, plague and the walking dead are its mockery, and we answer them without mercy.',
    },
    {
      title: 'What Is Precious Is Kept',
      text: 'Relics, wells of power and the old wonders of this world belong in worthy hands. The Rose decides which hands are worthy.',
    },
    {
      title: 'What Cannot Be Kept Is Denied',
      text: 'A font no one may draw from cannot be turned against the living. Better a silent well than a stolen one.',
    },
    {
      title: 'The Garden Is Quiet',
      text: 'We do not boast and we do not explain. The Rose blooms where it is planted, and it is rarely seen being planted.',
    },
  ],
  hierarchy: [
    {
      title: 'Rosewarder',
      role: 'Founder',
      description:
        'Keeper of the garden and sole voice of the Unseen Bloom, the patron no other member has ever met.',
    },
    {
      title: 'Emberwarders',
      role: 'Inner circle',
      description:
        'Trusted with the vaults and the deeper purposes of the Order. Few in number, chosen with great care.',
    },
    {
      title: 'Thornwarders',
      role: 'The blade',
      description:
        'Those who purge what is foul and guard what is claimed. Where the Rose must draw blood, a Thorn is already there.',
    },
    {
      title: 'Bloomwarders',
      role: 'The court',
      description:
        'Envoys, patrons and confidants in the noble houses of the Alliance. Their weapons are grace, gold and secrets.',
    },
  ],
  reach: [
    {
      name: 'The Root',
      region: 'Lordaeron',
      description:
        'The visible Order: scarlet, devout and beautiful. Here the faithful are gathered and the vaults are kept.',
    },
    {
      name: 'The Bloom',
      region: 'Stormwind · Ironforge · Theramore',
      description:
        'Salons, patronage and quiet influence among those who believe they are merely enjoying good company.',
    },
    {
      name: 'The Thorns',
      region: 'Booty Bay · Ratchet · Gadgetzan',
      description:
        'Merchant fronts on neutral ground. Things move through the Thorns that are never written down.',
    },
    {
      name: 'The Far Gardens',
      region: 'Kalimdor',
      description:
        'Expeditions to the old places of power, travelling as scholars, pilgrims and collectors of fine things.',
    },
  ],
  closing: {
    quote: 'The rose does not ask the gardener why it is pruned.',
    attribution: 'Sayings of the Rosewarder',
  },
  recruitment: {
    heading: 'The Rose Seeks the Worthy',
    text: 'Those of grace, discretion and conviction may find a place in the garden. Do not come looking for us. Be worth finding.',
    contactLabel: 'In game',
    contactValue: 'Whisper any Bloomwarder',
  },
}

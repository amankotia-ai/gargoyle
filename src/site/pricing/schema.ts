/* Product structured data for AI discoverability, carried over from the old page, which injected it into
   <head> from an effect. It is now rendered through Helmet, so the prerendered HTML carries it too.
   One change: the description's em dash is now a colon. */
const product = (name: string, description: string, brand: string, category: string, price?: string) => ({
  '@type': 'Product',
  name,
  description,
  brand: { '@type': 'Brand', name: brand },
  category,
  ...(price ? { offers: { '@type': 'Offer', price, priceCurrency: 'INR' } } : {}),
});

const products = [
  product('Aqara Hub M3', 'Central smart home hub supporting Zigbee 3.0 and Matter. Required for all Aqara device installations.', 'Aqara', 'Smart Home Hubs'),
  product('Aqara Smart Wall Switch Z1 Pro', 'HomeKit-compatible smart wall switch available in single, double, triple, and quad-gang configurations.', 'Aqara', 'Smart Switches'),
  product('Aqara Dual Relay Module T2', 'Retrofit-friendly smart relay module that fits behind existing switches for invisible smart home control.', 'Aqara', 'Smart Relays'),
  product('Aqara LED Bulb T2 GU10', 'HomeKit-compatible GU10 smart LED bulb with colour temperature and RGB control.', 'Aqara', 'Smart Lighting'),
  product('Aqara Presence Sensor FP2', 'Advanced mmWave presence sensor with zone detection for HomeKit automation.', 'Aqara', 'Sensors'),
  product('Aqara Camera E1', 'Indoor security camera with HomeKit Secure Video support and on-device processing.', 'Aqara', 'Security Cameras'),
  product('Aqara Smart Lock D200i', 'Premium fingerprint smart lock with HomeKit integration for keyless entry.', 'Aqara', 'Smart Locks'),
  product('Apple HomePod', 'Smart speaker and HomeKit hub for Siri voice control and multi-zone AirPlay 2 audio.', 'Apple', 'Voice Control & Audio', '32900'),
  product('Apple HomePod mini', 'Compact smart speaker and HomeKit hub for Siri control in every room.', 'Apple', 'Voice Control & Audio', '10900'),
  product('Aqara Curtain Controller C3', 'Motorised curtain controller with HomeKit and Siri support for automated curtain control.', 'Aqara', 'Curtain Automation'),
];

export const pricingSchema = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Gargoyle Smart Home Hardware Catalog',
  description:
    'Apple HomeKit-compatible smart home devices installed by Gargoyle: Aqara hubs, switches, sensors, cameras, locks, and Apple HomePod/TV.',
  url: 'https://gargoyle.in/pricing',
  itemListElement: products.map((item, i) => ({ '@type': 'ListItem', position: i + 1, item })),
};

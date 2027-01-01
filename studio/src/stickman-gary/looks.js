// Look library for Kalu and Battery. RULE (owner 2026-11-29): change hair style, outfit colours and body shape EVERY reel.
// Fixed identity only: Kalu = dark brown skin; Battery = spectacles. Pick a look not used in the last reels and log it in PUBLISHED.md.
export const KALU_LOOKS = [
  { name: 'mohawk-orange-tank', hair: 'mohawk', hairFill: '#15110f', body: '#F28C28', tw: 62, torso: 235, legH: 290, r: 118, shoe: '#222' },
  { name: 'buzz-red-hoodie', hair: 'buzz', hairFill: '#15110f', body: '#C93A3A', tw: 70, torso: 220, legH: 280, r: 124, shoe: '#F4EFE3' },
  { name: 'spiky-teal-tee', hair: 'spiky', hairFill: '#15110f', body: '#2BA6A0', tw: 58, torso: 240, legH: 300, r: 116, shoe: '#222' },
  { name: 'afro-yellow-tee', hair: 'afro', hairFill: '#15110f', body: '#F2C230', tw: 60, torso: 230, legH: 300, r: 120, shoe: '#7A4B2A' },
  { name: 'bun-purple-tee', hair: 'bun', hairFill: '#15110f', body: '#7A4FC9', tw: 56, torso: 235, legH: 310, r: 114, shoe: '#F4EFE3' },
  { name: 'curly-olive-sweater', hair: 'curly', hairFill: '#15110f', body: '#6E7B3C', tw: 64, torso: 228, legH: 292, r: 120, shoe: '#3A3A3A' }, // [5] 2026-12-01 momvoice
  { name: 'quiff-maroon-bomber', hair: 'quiff', hairFill: '#15110f', body: '#8E2B3A', tw: 60, torso: 236, legH: 300, r: 116, shoe: '#F4EFE3' }, // [6] 2026-12-02 recap
  { name: 'part-rust-sweater', hair: 'part', hairFill: '#15110f', body: '#B5532E', tw: 68, torso: 222, legH: 285, r: 122, shoe: '#C9A227' }, // [7] 2026-12-03 plants (stocky)
  { name: 'curly-foam-pink-towel', hair: 'curly', hairFill: '#15110f', body: '#6b3f22', tw: 62, torso: 232, legH: 292, r: 118, shoe: '#2B6FD6' }, // [8] 2026-12-03 IG paanch minute (bath: shampoo foam + pink towel)
  { name: 'spiky-emerald-jacket', hair: 'spiky', hairFill: '#15110f', body: '#1F7A4D', tw: 66, torso: 230, legH: 295, r: 120, shoe: '#F4EFE3' }, // [9] 2026-12-03 IG 52 cards
  { name: 'bun-marigold-kurta', hair: 'bun', hairFill: '#15110f', body: '#E39B1B', tw: 56, torso: 250, legH: 300, r: 114, shoe: '#7A4B2A' }, // [10] 2026-12-04 YT graveyard (wedding kurta, tall and lean)
  { name: 'quiff-cobalt-kurta', hair: 'quiff', hairFill: '#15110f', body: '#2F55B8', tw: 60, torso: 228, legH: 292, r: 120, shoe: '#222' }, // [11] 2026-12-04 IG paanch sau
  { name: 'afro-coral-tee', hair: 'afro', hairFill: '#15110f', body: '#EC6A52', tw: 66, torso: 222, legH: 288, r: 121, shoe: '#2BA6A0' }, // [12] 2026-12-04 IG 1000 bottles
  { name: 'mohawk-denim-jacket', hair: 'mohawk', hairFill: '#15110f', body: '#3F6FA8', tw: 64, torso: 226, legH: 290, r: 119, shoe: '#F4EFE3' }, // [13] 2026-12-05 IG gas (lift)
  { name: 'part-sage-hoodie', hair: 'part', hairFill: '#15110f', body: '#7C9A6B', tw: 68, torso: 224, legH: 286, r: 121, shoe: '#E8553D' }, // [14] 2026-12-05 IG sleep
  { name: 'curly-tangerine-polo', hair: 'curly', hairFill: '#15110f', body: '#E9762B', tw: 58, torso: 240, legH: 298, r: 117, shoe: '#2B3F7A' }, // [15] 2026-12-07 IG sweat (train)
  { name: 'buzz-sky-jumpsuit', hair: 'buzz', hairFill: '#15110f', body: '#37A3D9', tw: 62, torso: 232, legH: 296, r: 120, shoe: '#E39B1B' }, // [16] 2026-12-08 IG earth tunnel
  { name: 'spiky-plum-cardigan', hair: 'spiky', hairFill: '#15110f', body: '#7B3F8C', tw: 64, torso: 234, legH: 294, r: 118, shoe: '#F4EFE3' }, // [17] 2026-12-09 IG door-key pee rush (corridor)
  { name: 'afro-navy-vest', hair: 'afro', hairFill: '#15110f', body: '#2E3A66', tw: 62, torso: 230, legH: 296, r: 118, shoe: '#E9762B' }, // [18] 2026-12-10 IG office AC war
  { name: 'quiff-lime-tracksuit', hair: 'quiff', hairFill: '#15110f', body: '#9BC53D', tw: 70, torso: 218, legH: 282, r: 124, shoe: '#F4EFE3' }, // [19] 2026-12-11 YT nostril (rooftop at sunrise, stocky)
  { name: 'bun-raspberry-hoodie', hair: 'bun', hairFill: '#15110f', body: '#C2356B', tw: 66, torso: 226, legH: 288, r: 121, shoe: '#F4EFE3' }, // [20] 2026-12-11 IG stomach growl (library)
  { name: 'part-mustard-flannel', hair: 'part', hairFill: '#15110f', body: '#D9901F', tw: 60, torso: 234, legH: 296, r: 119, shoe: '#2B3F7A' }, // [21] 2026-12-14 IG float 0.1+0.2 (hostel room, 2 AM)
  { name: 'quiff-teal-muffler', hair: 'quiff', hairFill: '#15110f', body: '#0F6E72', tw: 66, torso: 232, legH: 292, r: 120, shoe: '#C65D3B' }, // [22] 2026-12-16 IG winter (rooftop, red muffler)
  { name: 'afro-turquoise-hibiscus', hair: 'afro', hairFill: '#15110f', body: '#17B3C4', tw: 72, torso: 224, legH: 284, r: 122, shoe: '#F2C230' }, // [23] 2026-12-17 YT vacation poop (hotel bathroom; hibiscus holiday shirt, yellow sunglasses on the hair, stocky)
  { name: 'buzz-cherry-pyjama-beanie', hair: 'buzz', hairFill: '#15110f', body: '#B22F4B', tw: 70, torso: 222, legH: 280, r: 124, shoe: '#8FD6B8' }, // [24] 2026-12-21 IG cold pee (winter bedroom, mustard woollen cap)
  { name: 'bun-petrol-shirt-mustard-tie', hair: 'bun', hairFill: '#15110f', body: '#1D5C63', tw: 64, torso: 228, legH: 292, r: 120, shoe: '#7A4B2A' }, // [25] 2026-12-23 YT leisure sickness (office last day -> purple living room; red scarf, red nose; borrows Cortisol's sweatband + whistle)
  { name: 'curly-sunflower-hoodie', hair: 'curly', hairFill: '#15110f', body: '#E0B93B', tw: 66, torso: 226, legH: 290, r: 119, shoe: '#2B3F7A' }, // [26] 2026-12-26 IG habit 66 days (new-year home gym)
  { name: 'mohawk-seafoam-jacket', hair: 'mohawk', hairFill: '#15110f', body: '#3DAA8A', tw: 63, torso: 230, legH: 292, r: 118, shoe: '#F2C230' }, // [27] 2026-12-28 IG 100 prisoners (stone cell)
  { name: 'buzz-tomato-reindeer-sweater', hair: 'buzz', hairFill: '#15110f', body: '#C8412F', tw: 68, torso: 226, legH: 288, r: 121, shoe: '#7A4B2A' }, // [28] 2026-12-30 YT divorce season (teal dining room at Christmas; cream sweater stripes, yellow paper crown, sits beside Priya)
  { name: 'bun-violet-party-hoodie', hair: 'bun', hairFill: '#15110f', body: '#7A4FD0', tw: 64, torso: 228, legH: 290, r: 118, shoe: '#F4EFE3' }, // [29] 2026-12-30 IG New Year in space (living room + space)
  { name: 'spiky-scarlet-lab-coat', hair: 'spiky', hairFill: '#15110f', body: '#E4E8EE', tw: 62, torso: 232, legH: 292, r: 117, shoe: '#C8412F' }, // [30] 2027-01-01 IG charged phone weight (workshop, white lab coat)
];
export const BATTERY_LOOKS = [ // always spectacles
  { name: 'curly-lilac-tee', hair: 'curly', hairFill: '#3a2a22', body: '#B58CE0', tw: 54, torso: 225, legH: 300, r: 112, shoe: '#F4EFE3', skin: '#E8B98F' },
  { name: 'quiff-green-tee', hair: 'quiff', hairFill: '#E8772E', body: '#2e9a6a', tw: 54, torso: 225, legH: 300, r: 112, shoe: '#F4EFE3', skin: '#E8B98F' },
  { name: 'part-navy-shirt', hair: 'part', hairFill: '#2A1D16', body: '#2B3F7A', tw: 52, torso: 230, legH: 310, r: 110, shoe: '#EDEDED', skin: '#EBC49A' },
  { name: 'spiky-pink-tee', hair: 'spiky', hairFill: '#6B4A2B', body: '#E8607A', tw: 56, torso: 220, legH: 290, r: 114, shoe: '#F4EFE3', skin: '#F2C9A5' },
  { name: 'buzz-grey-hoodie', hair: 'buzz', hairFill: '#2A1D16', body: '#7B8794', tw: 66, torso: 215, legH: 280, r: 118, shoe: '#222', skin: '#E8B98F' },
  { name: 'afro-teal-hoodie', hair: 'afro', hairFill: '#2A1D16', body: '#1F8A9B', tw: 62, torso: 222, legH: 295, r: 114, shoe: '#F4EFE3', skin: '#EBC49A' }, // [5] 2026-12-01 cleopatra
  { name: 'bun-mustard-sweater', hair: 'bun', hairFill: '#2A1D16', body: '#D9A033', tw: 70, torso: 212, legH: 282, r: 116, shoe: '#2B3F7A', skin: '#E8B98F' }, // [6] 2026-12-02 recap (+ white headphones)
  { name: 'mohawk-violet-hoodie', hair: 'mohawk', hairFill: '#2A1D16', body: '#6D4AC8', tw: 54, torso: 244, legH: 318, r: 108, shoe: '#F4EFE3', skin: '#EBC49A' }, // [7] 2026-12-03 plants (tall, slim)
  { name: 'buzz-white-banian', hair: 'buzz', hairFill: '#2A1D16', body: '#FAF7EE', tw: 58, torso: 232, legH: 298, r: 112, shoe: '#E8553D', skin: '#E8B98F' }, // [8] 2026-12-03 IG paanch minute
  { name: 'curly-sky-hoodie', hair: 'curly', hairFill: '#2A1D16', body: '#5BB3E8', tw: 60, torso: 218, legH: 286, r: 116, shoe: '#222', skin: '#EBC49A' }, // [9] 2026-12-03 IG 52 cards (+ red muffler)
  { name: 'spiky-maroon-nehru', hair: 'spiky', hairFill: '#2A1D16', body: '#7A1F3D', tw: 70, torso: 214, legH: 280, r: 120, shoe: '#D9A033', skin: '#E8B98F' }, // [10] 2026-12-04 YT graveyard (wedding Nehru jacket, short and round)
  { name: 'part-cream-kurta', hair: 'part', hairFill: '#4a3020', body: '#EFE2C4', tw: 58, torso: 224, legH: 290, r: 114, shoe: '#7A4B2A', skin: '#E8B98F' }, // [11] 2026-12-04 IG paanch sau
  { name: 'mohawk-mustard-sweatshirt', hair: 'mohawk', hairFill: '#2A1D16', body: '#E0B02F', tw: 68, torso: 218, legH: 284, r: 117, shoe: '#3A3A3A', skin: '#EBC49A' }, // [12] 2026-12-04 IG 1000 bottles (+ teal lab apron)
  { name: 'afro-berry-sweater', hair: 'afro', hairFill: '#2A1D16', body: '#A83E6B', tw: 64, torso: 220, legH: 292, r: 115, shoe: '#222', skin: '#EBC49A' }, // [13] 2026-12-05 IG gas (lift)
  { name: 'buzz-peach-tee', hair: 'buzz', hairFill: '#2A1D16', body: '#F2A07B', tw: 60, torso: 226, legH: 294, r: 113, shoe: '#3A3A3A', skin: '#E8B98F' }, // [14] 2026-12-05 IG sleep (+ pyjama feel)
  { name: 'quiff-mint-shirt', hair: 'quiff', hairFill: '#2A1D16', body: '#8FD6B8', tw: 66, torso: 218, legH: 282, r: 117, shoe: '#7A4B2A', skin: '#EBC49A' }, // [15] 2026-12-07 IG sweat (train)
  { name: 'bun-crimson-jacket', hair: 'bun', hairFill: '#2A1D16', body: '#C4314B', tw: 58, torso: 228, legH: 296, r: 113, shoe: '#F4EFE3', skin: '#E8B98F' }, // [16] 2026-12-08 IG earth tunnel
  { name: 'part-teal-shirt', hair: 'part', hairFill: '#2A1D16', body: '#17877A', tw: 60, torso: 224, legH: 292, r: 114, shoe: '#3A3A3A', skin: '#EBC49A' }, // [17] 2026-12-10 IG office AC war
  { name: 'curly-brick-sweatshirt', hair: 'curly', hairFill: '#2A1D16', body: '#C65D3B', tw: 62, torso: 220, legH: 290, r: 115, shoe: '#2B3F7A', skin: '#E8B98F' }, // [18] 2026-12-11 IG stomach growl
  { name: 'spiky-indigo-sweatshirt', hair: 'spiky', hairFill: '#2A1D16', body: '#4658B8', tw: 58, torso: 228, legH: 292, r: 114, shoe: '#E8553D', skin: '#E8B98F' }, // [19] 2026-12-14 IG float 0.1+0.2
  { name: 'afro-tomato-three-sweaters', hair: 'afro', hairFill: '#2A1D16', body: '#D6453D', tw: 86, torso: 232, legH: 282, r: 116, shoe: '#3A3A3A', skin: '#EBC49A' }, // [20] 2026-12-16 IG winter (three sweaters)
  { name: 'quiff-forest-sweater-earmuffs', hair: 'quiff', hairFill: '#2A1D16', body: '#2F6B4F', tw: 58, torso: 238, legH: 305, r: 112, shoe: '#D9A033', skin: '#EBC49A' }, // [21] 2026-12-21 IG cold pee (winter bedroom, coral earmuffs)
  { name: 'part-wine-trackjacket', hair: 'part', hairFill: '#2A1D16', body: '#7A2F4E', tw: 60, torso: 226, legH: 296, r: 114, shoe: '#F4EFE3', skin: '#EBC49A' }, // [22] 2026-12-26 IG habit 66 days
  { name: 'part-ginger-indigo-denim', hair: 'part', hairFill: '#E8772E', body: '#46508F', tw: 58, torso: 228, legH: 296, r: 114, shoe: '#F4EFE3', skin: '#EBC49A' }, // [23] 2026-12-28 IG 100 prisoners
  { name: 'afro-mustard-cardigan', hair: 'afro', hairFill: '#2A1D16', body: '#D9A033', tw: 70, torso: 230, legH: 292, r: 116, shoe: '#F4EFE3', skin: '#E8B98F' }, // [24] 2026-12-30 IG New Year in space
  { name: 'curly-teal-vest-tee', hair: 'curly', hairFill: '#2A1D16', body: '#2A8C8C', tw: 60, torso: 228, legH: 294, r: 115, shoe: '#E0B93B', skin: '#EBC49A' }, // [25] 2027-01-01 IG charged phone weight
];

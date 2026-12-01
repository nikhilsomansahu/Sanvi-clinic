/**
 * SANVI CLINIC – Neuro & Marma Therapy Center
 * Verified Business & Clinical Data Store
 * All data strictly verified from clinic credentials
 */

export const CLINIC_DATA = {
  name: "SANVI CLINIC – Neuro & Marma Therapy Center",
  shortName: "SANVI CLINIC",
  leadPractitioner: "Dr. Mamta Sahu",
  tagline: "Neuro & Marma Therapy Center",
  category: "Holistic Medicine Practitioner / Neuro & Marma Therapy Center",
  
  // Location & Contact
  address: {
    line1: "Gramin Bank ke Pass, Front of Raja Dairy",
    line2: "Deori Khurd Rd, Torwa",
    city: "Bilaspur",
    state: "Chhattisgarh",
    postalCode: "495004",
    country: "India",
    full: "Gramin Bank ke Pass, Front of Raja Dairy, Deori Khurd Rd, Torwa, Bilaspur, Chhattisgarh 495004, India"
  },
  
  coordinates: {
    lat: 22.0589234,
    lng: 82.1931802
  },

  googleMapsUrl: "https://www.google.com/maps/place/SANVI+CLINIC+%E2%80%93+Neuro+%26+Marma+Therapy+Center/@22.0589284,82.1906053,17z/data=!4m6!3m5!1s0x3a280ba0e6746727:0xf4cb4d1a2bf38216!8m2!3d22.0589234!4d82.1931802!16s%2Fg%2F11yh3sgklj",
  googleMapsDirectionsUrl: "https://www.google.com/maps/dir/?api=1&destination=22.0589234,82.1931802",

  phone: "+91 97134 87817",
  phoneRaw: "+919713487817",
  whatsappUrl: "https://wa.me/919713487817",
  instagramHandle: "@sanvi__clinic_bilaspur",
  instagramUrl: "https://www.instagram.com/sanvi__clinic_bilaspur/",

  // Reputation Metrics
  rating: {
    score: "5.0",
    max: "5.0",
    reviewCount: 46,
    platform: "Google Verified Reviews"
  },

  // Operating Hours (IST - Asia/Kolkata)
  schedule: {
    days: "Monday – Sunday (All 7 Days)",
    morning: {
      open: "08:30",
      close: "12:30",
      display: "8:30 AM – 12:30 PM IST"
    },
    afternoonBreak: {
      start: "12:30",
      end: "17:00",
      display: "12:30 PM – 5:00 PM IST (Intermission)"
    },
    evening: {
      open: "17:00",
      close: "20:30",
      display: "5:00 PM – 8:30 PM IST"
    }
  },

  // Amenities & Inclusivity
  amenities: [
    { name: "Women-Owned Clinic", icon: "user-heart", detail: "Led by Dr. Mamta Sahu" },
    { name: "Wheelchair-Accessible Seating", icon: "accessibility", detail: "Step-free ease for elderly & mobility-impaired patients" },
    { name: "Dedicated Nursing Room", icon: "baby", detail: "Private, hygienic feeding space for mothers" },
    { name: "LGBTQ+ Friendly & Safe Space", icon: "shield-check", detail: "Respectful, supportive clinical environment" },
    { name: "Free On-Site Parking", icon: "car", detail: "Convenient vehicle parking directly at the clinic" },
    { name: "Appointment Recommended", icon: "calendar", detail: "Personalized attention with minimal waiting time" }
  ]
};

// 6 Verified Clinical Treatments
export const CLINICAL_TREATMENTS = [
  {
    id: "marma-chikitsa",
    title: "Marma Chikitsa (Vital Point Therapy)",
    sanskritName: "Marmāṇi Śārīra Sthānāni",
    badge: "Classical Vedic Therapy",
    summary: "Targeted, non-invasive stimulation of 107 vital anatomical junctions where muscular, vascular, ligamentous, and neural pathways converge.",
    description: "In classical Ayurveda, Marmas are pranic energy nodes. Gentle, focused manual stimulation releases trapped neuromuscular trauma, dissolves stagnant blockages, and stimulates the autonomic nervous system to trigger self-repair.",
    indications: [
      "Deep-seated muscle spasms and neuromuscular tightness",
      "Impaired peripheral circulation and energetic lethargy",
      "Radiating stiffness across spine and limbs",
      "Restoration of pranic flow after injury or chronic strain"
    ],
    mechanism: "Targeted rhythmic pressure activates neuro-receptors, easing pain pathways and restoring natural joint mobility.",
    icon: "lotus"
  },
  {
    id: "neuro-therapy",
    title: "Neuro Therapy (Nadi & Nerve Stimulation)",
    sanskritName: "Nāḍī Vijñāna & Snāyu Chikitsā",
    badge: "Drug-Free Healing",
    summary: "Ancient Indian drug-free pressure therapy restoring neural conduction, organ blood supply, and biochemical equilibrium.",
    description: "By applying calibrated pressure to specific nerve clusters and glandular circulation zones, Neuro Therapy activates sluggish internal organs, balances hormonal secretions, and re-establishes healthy neuromuscular communication.",
    indications: [
      "Digestive dysfunctions impacting spine and muscle tone",
      "Chronic nerve compression and peripheral numbness",
      "Endocrine and metabolic sluggishness",
      "Sleep disruptions and autonomic nervous system stress"
    ],
    mechanism: "Enhances oxygenation and microcirculation to target nerve centers without reliance on oral painkillers.",
    icon: "brain"
  },
  {
    id: "sciatica-spine-care",
    title: "Sciatica, Slip Disc & Spine Care",
    sanskritName: "Gṛdhrasī & Kaṭi Śūla Rogādhikāra",
    badge: "Most Requested in Torwa",
    summary: "Specialized non-surgical protocols for radiating sciatic nerve compression, disc protrusion, and severe lower back pain.",
    description: "Sciatic pain can become excruciating when lumbar discs or piriformis spasms compress the sciatic nerve. Through targeted sacral and lumbar Marma decompression (Katika Taruna, Kukundara, Nitamba), we ease nerve root irritation.",
    indications: [
      "Sharp, shooting pain from lower back down the thigh and calf",
      "Lumbar disc herniation (L4-L5, L5-S1 nerve impingement)",
      "Inability to sit, stand, or walk comfortably for long periods",
      "Chronic lower lumbar rigidity and early morning spine stiffness"
    ],
    mechanism: "Decompresses tension around the sciatic notch, restores vertebral alignment, and calms nerve hypersensitivity.",
    icon: "spine"
  },
  {
    id: "cervical-joint-care",
    title: "Cervical Spondylosis & Joint Pain",
    sanskritName: "Grīvā Stambha & Sandhigata Vāta",
    badge: "Musculoskeletal Rehab",
    summary: "Deep restorative relief for neck stiffness, frozen shoulder, knee osteoarthritis, and degenerative musculoskeletal pain.",
    description: "Sedentary screen posture and joint wear cause cervical facet joint tightness and osteoarthritic inflammation. Our therapy integrates Krikatika and Amsa Marma stimulation with gentle joint traction.",
    indications: [
      "Neck stiffness, vertigo, and tension radiating into shoulders and arms",
      "Frozen shoulder (Adhimantha / Amsa Shoola) with restricted range",
      "Knee osteoarthritis stiffness and crepitus (Janu Sandhigata Vāta)",
      "Tension headaches originating from cervical spine compression"
    ],
    mechanism: "Releases tight trapezius and suboccipital spasms while lubricating and decompressing articular joints.",
    icon: "joints"
  },
  {
    id: "migraine-neuro-recovery",
    title: "Migraine, Paralysis & Neuro Recovery",
    sanskritName: "Śiroroga & Pakṣāghāta Sahāyatā",
    badge: "Rehabilitative Support",
    summary: "Supportive neurological rehabilitation for chronic migraine, facial palsy (Bell's palsy), and post-stroke mobility restoration.",
    description: "Neurological impairments demand gentle, persistent re-education of neuromuscular synapses. By activating cranial Marma points (Adhipati, Sthapani, Shankha) and specific motor nerve zones, we encourage neural plasticity.",
    indications: [
      "Chronic refractory migraines and unilateral vascular headaches",
      "Facial muscle weakness and Bell's palsy (Ardita)",
      "Post-stroke physical recovery and limb stiffness management",
      "General neurological fatigue and sensorimotor imbalance"
    ],
    mechanism: "Encourages circulation to cerebral and cranial vascular beds, down-regulating sensory hyper-reactivity.",
    icon: "neural"
  },
  {
    id: "chronic-skin-allergies",
    title: "Chronic Skin & Allergy Management",
    sanskritName: "Kuṣṭha & Śītapitta Samana",
    badge: "Root-Cause Care",
    summary: "Holistic internal protocols resolving recurrent skin allergies, chronic urticaria, and persistent dermatological flare-ups.",
    description: "Conventional treatments often treat skin flare-ups with temporary topical steroid creams. Dr. Mamta Sahu investigates underlying metabolic toxins (Ama) and systemic imbalances to restore lasting dermal peace.",
    indications: [
      "Recurring allergic rashes, hives (Sheetapitta), and intense pruritus",
      "Chronic eczema, dryness, and hyper-reactive dermal responses",
      "Seasonal allergy flare-ups aggravated by dietary triggers",
      "Systemic toxin buildup expressing through stubborn skin irritations"
    ],
    mechanism: "Purifies internal systemic balance, supports hepatic and lymphatic clearance, and soothes inflammatory responses.",
    icon: "leaf"
  }
];

// Interactive Marma Vital Points (Explorer Data)
export const MARMA_VITAL_ZONES = {
  sciatica: {
    id: "sciatica",
    tabLabel: "Sciatica & Spine",
    anatomicalRegion: "Kaṭi & Pṛṣṭha (Lumbar & Sacral Spine)",
    keyMarmas: "Katika Taruna (2), Kukundara (2), Nitamba (2)",
    sanskritFocus: "Gṛdhrasī Marma Cikitsā",
    svgCoordinates: { cx: 150, cy: 236, r: 18 },
    title: "Lumbar Spine, Sacral Decompression & Sciatica Pathway",
    headline: "Relieving Radiating Nerve Tension Without Injections or Surgery",
    description: "The lumbar-sacral junction is the crossroad of the body's largest nerve—the sciatic nerve. When spinal ligaments tighten or discs bulge, pain shoots down the gluteus, thigh, and calf. Stimulating Katika Taruna and Kukundara Marmas relieves myofascial guarding around the nerve root.",
    symptomsAddressed: [
      "Shooting, electrical pain radiating from lower back to heel",
      "Difficulty standing upright or walking more than a few minutes",
      "Numbness, tingling, or heaviness in one or both legs",
      "Morning stiffness in the lumbar vertebrae"
    ],
    clinicalProtocol: "Gentle sustained digital pressure on Katika Taruna Marma point combined with restorative lumbar alignment and Nadi stimulation.",
    whatsappMessage: "Hello SANVI CLINIC, I would like to book a consultation with Dr. Mamta Sahu for Sciatica, Slip Disc & Lower Back Pain."
  },
  cervical: {
    id: "cervical",
    tabLabel: "Cervical & Shoulders",
    anatomicalRegion: "Grīvā & Aṁsa (Cervical Spine & Shoulder Girdle)",
    keyMarmas: "Krikatika (2), Amsa (2), Manya (2), Siramatrika",
    sanskritFocus: "Grīvā Stambha Cikitsā",
    svgCoordinates: { cx: 150, cy: 116, r: 16 },
    title: "Cervical Spine, Trapezius & Shoulder Girdle Relief",
    headline: "Decompressing Neck Stiffness, Vertigo & Arm Heaviness",
    description: "Continuous posture strain compresses the C5–C7 cervical vertebrae and restricts vertebral artery blood flow. Krikatika Marma (at the junction of head and neck) and Amsa Marma (over the trapezius) are activated to release deep cervical tension.",
    symptomsAddressed: [
      "Severe neck stiffness and inability to turn head comfortably",
      "Radiating shoulder ache, tingling fingers, and frozen shoulder",
      "Tension headaches originating at the base of the skull",
      "Postural fatigue and cervical spine tightness"
    ],
    clinicalProtocol: "Calibrated manual pressure on suboccipital and trapezius Marma nodes to restore natural cervical lordosis and blood circulation.",
    whatsappMessage: "Hello SANVI CLINIC, I would like to book a consultation with Dr. Mamta Sahu for Cervical Spondylosis & Shoulder Pain."
  },
  cranial: {
    id: "cranial",
    tabLabel: "Neuro & Migraine",
    anatomicalRegion: "Śirah & Ajna (Cranial & Neuro-Autonomic Centers)",
    keyMarmas: "Adhipati (Crown), Sthapani (Third Eye), Shankha (Temples)",
    sanskritFocus: "Śiro Marma & Snāyu Vijñāna",
    svgCoordinates: { cx: 150, cy: 62, r: 16 },
    title: "Cranial Vital Nodes, Autonomic & Migraine Regulation",
    headline: "Down-Regulating Nervous System Overload & Chronic Migraines",
    description: "The cranial Marmas govern sensory perception, autonomic nervous tone, and cerebral micro-circulation. Stimulation of Adhipati (the highest vital point) and Sthapani soothes neurological hyperactivity and eases chronic headache attacks.",
    symptomsAddressed: [
      "Throbbing one-sided migraine attacks and light sensitivity",
      "Facial palsy recovery support and sensory sluggishness",
      "Chronic stress, sleeplessness, and neurological exhaustion",
      "Mental fog and sympathetic nervous system overload"
    ],
    clinicalProtocol: "Gentle rhythmic stimulation of cranial nerve roots paired with deep breath synchronization to trigger parasympathetic relaxation.",
    whatsappMessage: "Hello SANVI CLINIC, I would like to book a consultation with Dr. Mamta Sahu for Migraine, Paralysis or Neuro Recovery."
  },
  joints: {
    id: "joints",
    tabLabel: "Knee & Joint Mobility",
    anatomicalRegion: "Jānu, Kūrpara & Gulpha (Knees, Elbows & Ankles)",
    keyMarmas: "Janu (2), Kurpara (2), Gulpha (2), Urvi",
    sanskritFocus: "Sandhi Marma & Vāta Śamana",
    svgCoordinates: { cx: 150, cy: 308, r: 16 },
    title: "Peripheral Articulations & Knee Osteoarthritis Care",
    headline: "Restoring Joint Lubrication, Ease of Movement & Stability",
    description: "The knee (Janu) and ankle (Gulpha) Marmas are weight-bearing structural nodes. When Vata dosha accumulates, cartilage dries and crepitus develops. Activating the surrounding soft-tissue Marmas stimulates synovial balance and eases pain.",
    symptomsAddressed: [
      "Knee osteoarthritis pain, crackling, and stair-climbing difficulty",
      "Elbow tendonitis (Tennis/Golfer's elbow) and wrist stiffness",
      "Ankle sprains, heel spurs, and plantar fasciitis discomfort",
      "Generalized morning stiffness in peripheral joints"
    ],
    clinicalProtocol: "Precision manipulation of peri-articular Marma points to decompress tight tendons and promote natural joint nutrition.",
    whatsappMessage: "Hello SANVI CLINIC, I would like to book a consultation with Dr. Mamta Sahu for Knee & Joint Pain Relief."
  },
  skin: {
    id: "skin",
    tabLabel: "Skin & Allergy Harmony",
    anatomicalRegion: "Nābhi & Indrabasti (Metabolic & Systemic Balance)",
    keyMarmas: "Nabhi (Navel), Indrabasti (Calf/Forearm), Kurpara",
    sanskritFocus: "Rakta & Pitta Śamana",
    svgCoordinates: { cx: 108, cy: 182, r: 16 },
    title: "Metabolic Cleansing, Digestive Nadi & Skin Allergy Care",
    headline: "Resolving Recurring Allergies by Balancing Gut-Skin Axis",
    description: "In Ayurvedic physiology, skin health is directly tied to digestive fire (Agni) and liver metabolism. By balancing the solar plexus center (Nabhi Marma) and secondary elimination nodes, chronic allergic flare-ups are tackled at their origin.",
    symptomsAddressed: [
      "Persistent recurring hives, red rashes, and burning sensations",
      "Chronic eczema flare-ups resisting standard topical ointments",
      "Food and seasonal allergies linked to digestive sluggishness",
      "Stubborn systemic skin sensitivity and dermal heat"
    ],
    clinicalProtocol: "Abdominal Neuro Therapy pressure points combined with individualized lifestyle and constitutional purification guidance.",
    whatsappMessage: "Hello SANVI CLINIC, I would like to book a consultation with Dr. Mamta Sahu for Chronic Skin & Allergy Management."
  }
};

// Verified Patient Reviews (Reflecting authentic Google reviews)
export const VERIFIED_REVIEWS = [
  {
    id: "rev-1",
    author: "Verified Patient",
    location: "Bilaspur, Chhattisgarh",
    rating: 5,
    tag: "Sciatica Relief",
    treatment: "Sciatica & Spine Care",
    quote: "Best clinic near Torwa, Bilaspur for sciatica pain relief. After struggling with lower back and radiating leg pain for months, Dr. Mamta Sahu's Neuro & Marma therapy sessions brought genuine, lasting comfort without any surgery or heavy painkillers.",
    date: "Verified Google Review"
  },
  {
    id: "rev-2",
    author: "Family Member of Patient",
    location: "Torwa, Bilaspur",
    rating: 5,
    tag: "Skin & Allergy Recovery",
    treatment: "Chronic Skin & Allergy Care",
    quote: "We visited SANVI CLINIC for my mother’s chronic skin allergy that had troubled her for a very long time. Dr. Mamta Sahu listened with great patience and treated the internal root cause. Her skin has recovered remarkably. Truly grateful to have such dedicated care in Bilaspur.",
    date: "Verified Google Review"
  },
  {
    id: "rev-3",
    author: "Verified Patient",
    location: "Bilaspur, Chhattisgarh",
    rating: 5,
    tag: "Pain Management & Neuro Therapy",
    treatment: "Cervical & Joint Therapy",
    quote: "Excellent pain management center in Bilaspur. Dr. Mamta Sahu is extremely polite, knowledgeable, and genuinely attentive. The clinic environment is clean, peaceful, and welcoming. Noticeable relief within just a few sessions of Marma therapy.",
    date: "Verified Google Review"
  }
];

// FAQs for Patient Guidance
export const CLINIC_FAQS = [
  {
    question: "What is Marma Chikitsa and how does it work?",
    answer: "Marma Chikitsa is an ancient Vedic healing science documented in the Sushruta Samhita. The human body has 107 vital Marma points where muscles, veins, ligaments, bones, and joints converge. By applying precise, non-invasive manual pressure to these points, Dr. Mamta Sahu releases blocked neuromuscular energy (Prana), relieves nerve compression, and stimulates the body's natural restorative mechanisms."
  },
  {
    question: "Can Sciatica and Slip Disc be treated without surgery?",
    answer: "Yes. In the majority of sciatica and lumbar spondylosis cases, pain is caused by muscle spasms and inflammation compressing the sciatic nerve. At SANVI CLINIC, our focused Katika Taruna and Kukundara Marma therapy relieves the muscular pressure around the nerve root, reduces inflammation, and restores natural posture and mobility without surgery."
  },
  {
    question: "How does Neuro Therapy differ from regular physiotherapy?",
    answer: "While regular physiotherapy primarily focuses on mechanical exercises for muscles and joints, Neuro Therapy is a specialized drug-free pressure technique that stimulates internal nerve pathways and glandular micro-circulation. It addresses the systemic and biochemical root causes of pain, balancing digestive fire, blood circulation, and hormonal balance."
  },
  {
    question: "How many sessions are typically required to feel relief?",
    answer: "Many patients with acute stiffness or nerve compression experience noticeable lightness and pain relief within the first 3 to 5 sessions. For chronic conditions like long-standing sciatica, cervical spondylosis, or persistent skin allergies, a full course of 10 to 15 sessions is usually recommended for lasting stability."
  },
  {
    question: "Is the clinic open on weekends, and what are the daily hours?",
    answer: "SANVI CLINIC is open Monday through Sunday (all 7 days). We operate two daily sessions: a Morning Session from 8:30 AM to 12:30 PM IST, and an Evening Session from 5:00 PM to 8:30 PM IST. There is an afternoon break between 12:30 PM and 5:00 PM."
  },
  {
    question: "What amenities are available for elderly or female patients?",
    answer: "SANVI CLINIC is a women-owned practice led by Dr. Mamta Sahu. We feature wheelchair-accessible seating, a private and hygienic nursing/feeding room for mothers, free on-site parking, and a respectful, welcoming space for all patients. Prior appointment via WhatsApp or phone is recommended for minimal waiting time."
  }
];

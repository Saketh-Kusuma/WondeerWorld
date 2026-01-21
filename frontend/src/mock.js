// WonderWorld Adventure Park Mock Data

export const parkInfo = {
  name: "WonderWorld",
  tagline: "Where Wonder Comes to Life!",
  heroImage: "https://images.pexels.com/photos/2128165/pexels-photo-2128165.jpeg"
};

export const tickets = [
  {
    id: 1,
    name: "General Admission",
    age: "12+",
    price: 129,
    description: "Includes all rides and attractions",
    popular: true
  },
  {
    id: 2,
    name: "Child Admission",
    age: "3-11",
    price: 109,
    description: "Under 3 enters free"
  },
  {
    id: 3,
    name: "Senior Admission",
    age: "65+",
    price: 99,
    description: "Valid ID required"
  },
  {
    id: 4,
    name: "Multi-Day Pass",
    age: "3 Days",
    price: 299,
    description: "Park-hopping included",
    popular: true
  },
  {
    id: 5,
    name: "FastLane Pass Add-on",
    age: "Add-on",
    price: 59,
    description: "Skip the lines on select attractions"
  },
  {
    id: 6,
    name: "Annual Pass",
    age: "1 Year",
    price: 899,
    description: "Includes parking & special discounts"
  }
];

export const attractions = [
  {
    category: "For Young Kids (Ages 3-7)",
    rides: [
      {
        name: "Pixie Meadow Carousel",
        description: "Gentle ride through fairyland animals"
      },
      {
        name: "Bubbles & Giggles Lagoon",
        description: "Splash pad with playful animations"
      },
      {
        name: "Treetop Tots Adventure",
        description: "Mini obstacle course for little ones"
      },
      {
        name: "Snuggle Safari Train",
        description: "Jungle-themed scenic ride with animatronics"
      }
    ]
  },
  {
    category: "For All Ages (Families & Teens)",
    rides: [
      {
        name: "Quest of the Crystal Guardians",
        description: "Indoor 4D interactive light-blaster ride"
      },
      {
        name: "Dreamlight Express",
        description: "Scenic storytelling train ride"
      },
      {
        name: "Wonder SkyRide",
        description: "Flying gondola with panoramic views"
      },
      {
        name: "Legends on Ice",
        description: "Live skating show with magical themes"
      }
    ]
  },
  {
    category: "For Thrill Seekers (Ages 10+)",
    rides: [
      {
        name: "Phantom Vale Coaster",
        description: "Haunted high-speed coaster"
      },
      {
        name: "AetherStorm: Flight of Fury",
        description: "Suspended inverted coaster with loops"
      },
      {
        name: "Doom Mine Plunge",
        description: "Water-coaster with backward drops"
      },
      {
        name: "Galactic Warp Simulator",
        description: "VR space battle motion simulator"
      }
    ]
  },
  {
    category: "For Adults or Slower-Paced Visitors",
    rides: [
      {
        name: "Mystic Gardens Walkthrough",
        description: "Tranquil botanical trail"
      },
      {
        name: "Royal Theater",
        description: "Broadway-style live musicals"
      },
      {
        name: "Twilight River Cruise",
        description: "Serene evening boat ride"
      },
      {
        name: "Vintage Time Machine",
        description: "Nostalgic ride through dreamy eras"
      }
    ]
  }
];

export const shows = [
  {
    name: "Royal Parade of Lights",
    time: "7:00 PM nightly"
  },
  {
    name: "Dragon Awakening Show",
    time: "3:00 PM & 5:00 PM daily"
  },
  {
    name: "Nightfall Spectacular Fireworks",
    time: "9:30 PM nightly"
  }
];

export const dining = [
  {
    name: "Royal Banquet Hall",
    description: "Castle-themed fine dining w/ character visits",
    type: "Fine Dining"
  },
  {
    name: "Galaxy Grub Hub",
    description: "Sci-fi quick service with plant-based options",
    type: "Quick Service"
  },
  {
    name: "Jungle Munch Café",
    description: "Family-friendly, classic favorites",
    type: "Casual Dining"
  },
  {
    name: "Meadow Market",
    description: "Snacks, smoothies, coffee",
    type: "Snacks"
  }
];

export const accommodations = [
  {
    name: "WonderWorld Hotel",
    subtitle: "On-site Luxury",
    rooms: [
      {
        type: "Standard Room",
        price: 299,
        capacity: "Sleeps 4"
      },
      {
        type: "Suite",
        price: 499,
        capacity: "Sleeps 6"
      }
    ],
    features: "Early park access (8 AM), free breakfast, character dining, free shuttle to park"
  },
  {
    name: "Magic Grove Inn",
    subtitle: "Budget, 5-min walk",
    rooms: [
      {
        type: "Standard Room",
        price: 139,
        capacity: "Varies"
      }
    ],
    features: "Park shuttle every 20 mins, discounted park ticket bundles"
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    text: "WonderWorld exceeded all our expectations! The rides were thrilling, and the staff was incredibly friendly. Our kids had the time of their lives!",
    rating: 5
  },
  {
    id: 2,
    name: "Michael Chen",
    text: "The FastLane pass was worth every penny. We got to experience everything without long waits. The fireworks show was absolutely spectacular!",
    rating: 5
  },
  {
    id: 3,
    name: "Emily Rodriguez",
    text: "Perfect family vacation spot! Something for everyone from toddlers to grandparents. The on-site hotel made it so convenient.",
    rating: 5
  }
];

export const parkHours = {
  mainPark: "9:00 AM - 10:00 PM",
  hotel: "24/7",
  dining: "10:30 AM - 9:30 PM",
  waterpark: "10:00 AM - 6:00 PM",
  parade: "8:30 PM - 9:00 PM"
};

export const chatbotResponses = [
  {
    question: "What are the best rides for toddlers?",
    answer: "For toddlers, I recommend Pixie Meadow Carousel, Bubbles & Giggles Lagoon, Treetop Tots Adventure, and Snuggle Safari Train!"
  },
  {
    question: "What are the park hours?",
    answer: "Main Park: 9:00 AM - 10:00 PM. Wonder Waterpark: 10:00 AM - 6:00 PM. Hours may vary on holidays."
  },
  {
    question: "Tell me about the FastLane Pass",
    answer: "FastLane Pass is $59 and lets you skip the lines on select attractions. It's perfect for maximizing your park experience!"
  },
  {
    question: "What shows are available?",
    answer: "We have Royal Parade of Lights at 7 PM, Dragon Awakening Show at 3 PM & 5 PM, and Nightfall Spectacular Fireworks at 9:30 PM!"
  },
  {
    question: "Do you have dining options?",
    answer: "Yes! We have Royal Banquet Hall, Galaxy Grub Hub, Jungle Munch Café, and Meadow Market. All accommodate dietary needs."
  }
];
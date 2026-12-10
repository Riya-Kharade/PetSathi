document.addEventListener("DOMContentLoaded", () => {
  const searchForm = document.getElementById("search-form");
  const searchInput = document.getElementById("search-input");
  const clearSearchButton = document.getElementById("clear-search");
  const resultsGrid = document.getElementById("results-grid");
  const resultsHeading = document.getElementById("results-heading");
  const resultsCount = document.getElementById("results-count");
  const queryStatus = document.getElementById("query-status");
  const currentQueryLabel = document.getElementById("current-query-label");
  const activeCategoryLabel = document.getElementById("active-category-label");
  const activeSpeciesLabel = document.getElementById("active-species-label");
  const categoryButtons = Array.from(document.querySelectorAll(".category-filter"));
  const speciesButtons = Array.from(document.querySelectorAll(".species-filter"));
  const sortSelect = document.getElementById("sort-select");
  const noResults = document.getElementById("no-results");
  const resetButton = document.getElementById("reset-search");

  if (
    !searchForm ||
    !searchInput ||
    !clearSearchButton ||
    !resultsGrid ||
    !resultsHeading ||
    !resultsCount ||
    !queryStatus ||
    !currentQueryLabel ||
    !activeCategoryLabel ||
    !activeSpeciesLabel ||
    !sortSelect ||
    !noResults ||
    !resetButton
  ) {
    console.error("PetSathi search page: Required elements were not found.");
    return;
  }

  const categories = {
    all: "All Results",
    "pet-care": "Pet Care",
    "pet-breeds": "Pet Breeds",
    health: "Health",
    behaviour: "Behaviour",
    "pet-services": "Pet Services",
    "pet-guidance": "Pet Guidance",
    community: "Community"
  };

  const species = {
    all: "All Pets",
    dogs: "Dogs",
    cats: "Cats",
    birds: "Birds",
    rabbits: "Rabbits",
    fish: "Aquarium Fish",
    reptiles: "Reptiles"
  };

  const speciesImages = {
    general: "https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=800&q=85",
    smallPets: "https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&w=800&q=85",
    dogs: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=85",
    cats: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=85",
    birds: "https://images.unsplash.com/photo-1522926193341-e9ffd686c60f?auto=format&fit=crop&w=800&q=85",
    rabbits: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=800&q=85",
    fish: "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=800&q=85",
    reptiles: "https://images.unsplash.com/photo-1532666331191-78776c6a6e32?auto=format&fit=crop&w=800&q=85"
  };

  const resultImages = {
    "pets/dogs/breeds.html": "https://images.unsplash.com/photo-1757685546168-bbab7127b3aa?auto=format&fit=crop&w=700&q=85",
    "pets/dogs/care.html": "https://images.unsplash.com/photo-1535930891776-0c2dfb7fda1a?auto=format&fit=crop&w=700&q=85",
    "pets/dogs/food.html": "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=700&q=85",
    "pets/dogs/health.html": "https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=700&q=85",
    "pets/dogs/training.html": "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=700&q=85",
    "pets/dogs/walking.html": "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=700&q=85",
    "pets/cats/breeds.html": "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=700&q=85",
    "pets/cats/care.html": "https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&w=700&q=85",
    "pets/cats/nutrition.html": "https://images.unsplash.com/photo-1589883661923-6476cb0ae9f2?auto=format&fit=crop&w=700&q=85",
    "pets/cats/behaviour.html": "https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=700&q=85",
    "pets/birds/species.html": "https://images.unsplash.com/photo-1480044965905-02098d419e96?auto=format&fit=crop&w=700&q=85",
    "pets/birds/care.html": "https://images.unsplash.com/photo-1598755257130-c2aaca1f061c?auto=format&fit=crop&w=700&q=85",
    "pets/birds/nutrition.html": "https://images.unsplash.com/photo-1516245834210-c4c142787335?auto=format&fit=crop&w=700&q=85",
    "pets/birds/safety.html": "https://images.unsplash.com/photo-1520808663317-647b476a81b9?auto=format&fit=crop&w=700&q=85",
    "pets/birds/behaviour.html": "https://images.unsplash.com/photo-1522858547137-f1dcec554f55?auto=format&fit=crop&w=700&q=85",
    "pets/rabbits/breeds.html": "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=700&q=85",
    "pets/rabbits/care.html": "https://plus.unsplash.com/premium_photo-1661832480567-68a86cb46f34?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "pets/rabbits/nutrition.html": "https://images.unsplash.com/photo-1597306599196-bf148477596b?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "pets/rabbits/health.html": "https://images.unsplash.com/photo-1535241749838-299277b6305f?q=80&w=446&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "pets/rabbits/behaviour.html": "https://images.pexels.com/photos/11431017/pexels-photo-11431017.jpeg?auto=compress&cs=tinysrgb&w=800",
    "pets/rabbits/safety.html": "https://images.unsplash.com/photo-1604953301575-7e3e9db82b04?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    "pets/fish/breeds.html": "https://images.unsplash.com/photo-1516683037151-9a17603a8dc7?auto=format&fit=crop&w=700&q=85",
    "pets/fish/care.html": "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=700&q=85",
    "pets/fish/nutrition.html": "https://images.unsplash.com/photo-1546026423-cc4642628d2b?auto=format&fit=crop&w=700&q=85",
    "pets/fish/health.html": "https://images.unsplash.com/photo-1524704654690-b56c05c78a00?auto=format&fit=crop&w=700&q=85",
    "pets/fish/behaviour.html": "https://images.unsplash.com/photo-1737688670910-084f54254e73?auto=format&fit=crop&w=700&q=85",
    "pets/fish/safety.html": "https://images.unsplash.com/photo-1691387824643-227cc84127cf?auto=format&fit=crop&w=700&q=80",
    "pets/reptiles/breeds.html": "https://images.unsplash.com/photo-1579702160915-63f490960c3d?auto=format&fit=crop&w=800&q=80",
    "pets/reptiles/care.html": "https://images.unsplash.com/photo-1768346614944-e4227340bf52?auto=format&fit=crop&w=800&q=80",
    "pets/reptiles/nutrition.html": "https://images.unsplash.com/photo-1618376371213-3e40848d2581?auto=format&fit=crop&w=800&q=80",
    "pets/reptiles/health.html": "https://images.unsplash.com/photo-1542625331-b72c87806d21?auto=format&fit=crop&w=800&q=80",
    "pets/reptiles/behaviour.html": "https://images.unsplash.com/photo-1532666331191-78776c6a6e32?auto=format&fit=crop&w=800&q=80",
    "pets/reptiles/safety.html": "https://images.unsplash.com/photo-1687134666948-2111d1e991aa?auto=format&fit=crop&w=800&q=80"
  };

  // These entries correspond to existing PetSathi pages and sections.
  const searchIndex = [
    {
      title: "Explore Different Dog Breeds",
      description: "Explore popular dog breeds, their physical characteristics, temperament, grooming needs, lifespan, and exercise requirements.",
      href: "pets/dogs/breeds.html",
      icon: "🐕",
      category: "pet-breeds",
      categories: ["pet-breeds"],
      keywords: "dogs puppies breed comparison golden retriever labrador german shepherd"
    },
    {
      title: "Explore Different Cat Breeds",
      description: "Learn about cat breed characteristics, temperament, coat types, grooming requirements, and breed comparisons.",
      href: "pets/cats/breeds.html",
      icon: "🐈",
      category: "pet-breeds",
      categories: ["pet-breeds"],
      keywords: "cats kittens breeds comparison"
    },
    {
      title: "Rabbit Breeds & Characteristics",
      description: "Explore rabbit breeds, size categories, coat types, grooming routines, temperament, and side-by-side comparisons.",
      href: "pets/rabbits/breeds.html",
      icon: "🐇",
      category: "pet-breeds",
      categories: ["pet-breeds"],
      keywords: "rabbit rabbits bunny bunnies breed comparison"
    },
    {
      title: "Popular Pet Bird Species",
      description: "Discover companion bird species, their personalities, approximate size, lifespan, and care requirements.",
      href: "pets/birds/species.html",
      icon: "🐦",
      category: "pet-breeds",
      categories: ["pet-breeds"],
      keywords: "birds bird species parrot budgie cockatiel lovebird"
    },
    {
      title: "Explore Different Fish Breeds",
      description: "Explore freshwater, saltwater, and beginner-friendly aquarium fish, with species and aquarium care information.",
      href: "pets/fish/breeds.html",
      icon: "🐠",
      category: "pet-breeds",
      categories: ["pet-breeds"],
      keywords: "fish fishes aquarium aquatic species breed"
    },
    {
      title: "Popular Reptile Breeds & Care Guide",
      description: "Learn about popular pet reptiles, including leopard geckos, bearded dragons, geckos, snakes, and tortoises.",
      href: "pets/reptiles/breeds.html",
      icon: "🦎",
      category: "pet-breeds",
      categories: ["pet-breeds", "pet-care"],
      keywords: "reptile reptiles leopard gecko bearded dragon ball python corn snake tortoise"
    },
    {
      title: "Complete Guide to Dog Care",
      description: "A practical guide to daily dog care, grooming, puppy and senior care, safety, and preventive veterinary visits.",
      href: "pets/dogs/care.html",
      icon: "🐕",
      category: "pet-care",
      categories: ["pet-care", "health"],
      keywords: "dog dogs puppy puppies grooming hygiene safety vet veterinary wellness pet health"
    },
    {
      title: "Complete Guide to Cat Care & Health",
      description: "Explore cat care routines, nutrition, coat grooming, dental care, kitten milestones, senior wellness, and vet advice.",
      href: "pets/cats/care.html",
      icon: "🐈",
      category: "pet-care",
      categories: ["pet-care", "health"],
      keywords: "cat cats kitten kittens grooming dental wellness veterinary vet pet health"
    },
    {
      title: "Bird Care & Health Guide",
      description: "A practical guide to daily bird care, safe housing, health and wellness, and household safety.",
      href: "pets/birds/care.html",
      icon: "🐦",
      category: "pet-care",
      categories: ["pet-care", "health"],
      keywords: "bird birds feather cage housing pet health safety wellness"
    },
    {
      title: "Rabbit Care & Health Guide",
      description: "Learn about rabbit routines, housing, grooming, hygiene, exercise, litter training, companionship, and care checklists.",
      href: "pets/rabbits/care.html",
      icon: "🐇",
      category: "pet-care",
      categories: ["pet-care", "health"],
      keywords: "rabbit rabbits bunny bunnies grooming housing exercise pet health wellness"
    },
    {
      title: "Complete Fish Care Guide",
      description: "Learn about aquarium setup, water quality, filtration, cleaning, temperature, daily fish care, and safe acclimation.",
      href: "pets/fish/care.html",
      icon: "🐠",
      category: "pet-care",
      categories: ["pet-care", "health"],
      keywords: "fish fishes aquarium water tank filter temperature aquatic pet health"
    },
    {
      title: "Complete Reptile Care Guide",
      description: "Explore reptile habitats, temperature, humidity, UVB lighting, nutrition, hygiene, handling, and health monitoring.",
      href: "pets/reptiles/care.html",
      icon: "🦎",
      category: "pet-care",
      categories: ["pet-care", "health"],
      keywords: "reptile reptiles habitat enclosure humidity uvb handling pet health"
    },
    {
      title: "General Pet Care & Exotic Husbandry Guide",
      description: "Find guidance on companion pet husbandry, enclosure cleaning, health monitoring, first-aid kits, and exotic veterinarians.",
      href: "pets/other/general-care.html",
      icon: "🐾",
      category: "pet-care",
      categories: ["pet-care", "health", "pet-guidance"],
      keywords: "other pets exotic husbandry enclosure hygiene emergency first aid veterinarian"
    },
    {
      title: "Small Pets Information Guide | Hamsters, Guinea Pigs, Ferrets & More",
      description: "Compare small pets including hamsters, guinea pigs, mice, rats, gerbils, ferrets, chinchillas, and hedgehogs.",
      href: "pets/other/small-pets.html",
      icon: "🐹",
      category: "pet-guidance",
      categories: ["pet-guidance", "pet-care"],
      keywords: "small pets hamster guinea pig mice rats gerbil ferret chinchilla hedgehog habitat adoption"
    },
    {
      title: "Dog Food & Nutrition Guide",
      description: "Explore balanced dog diets, safe and toxic foods, age-based feeding, schedules, recipes, and nutrition FAQs.",
      href: "pets/dogs/food.html",
      icon: "🐕",
      category: "pet-care",
      categories: ["pet-care", "health"],
      keywords: "dog dogs puppy pet nutrition food diet feeding healthy toxic foods"
    },
    {
      title: "Cat Food & Nutrition Guide | Healthy Food, Happy Cats",
      description: "Learn about feline dietary needs, protein, food types, feeding schedules, foods to avoid, and hydration.",
      href: "pets/cats/nutrition.html",
      icon: "🐈",
      category: "pet-care",
      categories: ["pet-care", "health"],
      keywords: "cat cats kitten pet nutrition food diet feeding hydration"
    },
    {
      title: "Bird Food & Nutrition Guide | Healthy Diet for Happy Birds",
      description: "Learn about balanced bird diets, safe fruits and vegetables, foods to avoid, and species-specific feeding.",
      href: "pets/birds/nutrition.html",
      icon: "🐦",
      category: "pet-care",
      categories: ["pet-care", "health"],
      keywords: "bird birds parrot budgie cockatiel pet nutrition food diet feeding"
    },
    {
      title: "Rabbit Food & Nutrition Guide",
      description: "Explore grass hay, leafy vegetables, measured pellets, safe fruits, foods to avoid, and healthy rabbit feeding routines.",
      href: "pets/rabbits/nutrition.html",
      icon: "🐇",
      category: "pet-care",
      categories: ["pet-care", "health"],
      keywords: "rabbit rabbits bunny hay vegetables pet nutrition food diet feeding"
    },
    {
      title: "Complete Fish Nutrition Guide",
      description: "Learn about fish food, species-specific diets, feeding schedules, foods to avoid, and healthy feeding tips.",
      href: "pets/fish/nutrition.html",
      icon: "🐠",
      category: "pet-care",
      categories: ["pet-care", "health"],
      keywords: "fish fishes aquarium pet nutrition food diet feeding herbivore carnivore"
    },
    {
      title: "Reptile Nutrition & Feeding Guide",
      description: "Explore species-specific reptile diets, feeder insects, safe greens, supplements, feeding schedules, and routines.",
      href: "pets/reptiles/nutrition.html",
      icon: "🦎",
      category: "pet-care",
      categories: ["pet-care", "health"],
      keywords: "reptile reptiles pet nutrition food diet feeding insects calcium greens"
    },
    {
      title: "Dog Health & Wellness",
      description: "Explore dog health and wellness topics, preventive care, and signs that may need veterinary attention.",
      href: "pets/dogs/health.html",
      icon: "🩺",
      category: "health",
      categories: ["health", "pet-care"],
      keywords: "dog dogs puppy pet health wellness veterinary vet preventive care"
    },
    {
      title: "Rabbit Health & Wellness Guide",
      description: "Learn about healthy rabbit signs, common health problems, warning signs, dental and digestive health, and preventive care.",
      href: "pets/rabbits/health.html",
      icon: "🩺",
      category: "health",
      categories: ["health", "pet-care"],
      keywords: "rabbit rabbits bunny pet health wellness dental digestive veterinarian"
    },
    {
      title: "Fish Health and Wellness Guide",
      description: "Recognize healthy fish, common diseases, illness warning signs, water quality needs, and preventive aquatic care.",
      href: "pets/fish/health.html",
      icon: "🩺",
      category: "health",
      categories: ["health", "pet-care"],
      keywords: "fish fishes aquarium aquatic pet health wellness disease ich fin rot"
    },
    {
      title: "Reptile Health & Wellness Guide",
      description: "Explore reptile health topics including common problems, metabolic bone disease, respiratory care, and prevention.",
      href: "pets/reptiles/health.html",
      icon: "🩺",
      category: "health",
      categories: ["health", "pet-care"],
      keywords: "reptile reptiles pet health wellness shedding respiratory digestive"
    },
    {
      title: "Bird Safety Guide",
      description: "Find practical ways to protect pet birds from common household hazards.",
      href: "pets/birds/safety.html",
      icon: "🐦",
      category: "pet-care",
      categories: ["pet-care"],
      keywords: "bird birds pet safety hazards home household"
    },
    {
      title: "Rabbit Safety Guide",
      description: "Learn about rabbit safety at home and outdoors, including hazards, food and plant safety, handling, and emergency care.",
      href: "pets/rabbits/safety.html",
      icon: "🐇",
      category: "pet-care",
      categories: ["pet-care"],
      keywords: "rabbit rabbits bunny pet safety home outdoors plants emergency"
    },
    {
      title: "Fish Safety & Aquarium Protection",
      description: "Learn about aquarium stability, water parameters, equipment maintenance, fish compatibility, acclimation, and emergencies.",
      href: "pets/fish/safety.html",
      icon: "🐠",
      category: "pet-care",
      categories: ["pet-care"],
      keywords: "fish fishes aquarium pet safety tank water equipment"
    },
    {
      title: "Reptile Safety Guide",
      description: "Find practical reptile safety tips for handling, household hazards, enclosure care, and hygiene.",
      href: "pets/reptiles/safety.html",
      icon: "🦎",
      category: "pet-care",
      categories: ["pet-care"],
      keywords: "reptile reptiles pet safety handling household hazards enclosure hygiene"
    },
    {
      title: "Dog Training & Behaviour Guide",
      description: "Learn positive reinforcement, foundational obedience, puppy and house training, leash manners, and common behaviour solutions.",
      href: "pets/dogs/training.html",
      icon: "🐕",
      category: "behaviour",
      categories: ["behaviour", "pet-guidance"],
      keywords: "dog dogs puppy training behaviour behavior positive reinforcement obedience leash"
    },
    {
      title: "Understanding Cat Behaviour & Training Guide",
      description: "Explore cat behaviour, body language, positive training, enrichment, and common feline habits.",
      href: "pets/cats/behaviour.html",
      icon: "🐈",
      category: "behaviour",
      categories: ["behaviour", "pet-guidance"],
      keywords: "cat cats kitten behaviour behavior body language training enrichment"
    },
    {
      title: "Bird Behaviour & Enrichment",
      description: "Learn about bird behaviour, communication, positive training, enrichment, and social bonding.",
      href: "pets/birds/behaviour.html",
      icon: "🐦",
      category: "behaviour",
      categories: ["behaviour", "pet-guidance"],
      keywords: "bird birds behaviour behavior communication training enrichment bonding"
    },
    {
      title: "Understand Every Hop, Binky & Bunny Behaviour",
      description: "Understand rabbit body language, binkies, communication, bonding, stress signals, reward-based training, and enrichment.",
      href: "pets/rabbits/behaviour.html",
      icon: "🐇",
      category: "behaviour",
      categories: ["behaviour", "pet-guidance"],
      keywords: "rabbit rabbits bunny binky behaviour behavior communication stress training"
    },
    {
      title: "Understanding Fish Behaviour",
      description: "Explore fish swimming patterns, social behaviour, territorial dynamics, feeding habits, stress signals, and enrichment.",
      href: "pets/fish/behaviour.html",
      icon: "🐠",
      category: "behaviour",
      categories: ["behaviour", "pet-guidance"],
      keywords: "fish fishes aquarium behaviour behavior swimming social territorial stress"
    },
    {
      title: "Reptile Behaviour Guide",
      description: "Understand reptile body language, natural instincts, stress signals, responsible interaction, and species-specific behaviour.",
      href: "pets/reptiles/behaviour.html",
      icon: "🦎",
      category: "behaviour",
      categories: ["behaviour", "pet-guidance"],
      keywords: "reptile reptiles behaviour behavior body language instincts stress"
    },
    {
      title: "Dog Walking & Exercise Guide",
      description: "Explore daily walking needs, outdoor activities, walking accessories, safety, weather, and after-walk care.",
      href: "pets/dogs/walking.html",
      icon: "🐕",
      category: "pet-services",
      categories: ["pet-services", "pet-care"],
      actionLabel: "Explore Guide",
      keywords: "dog dogs puppy walking exercise daily walk outdoor fitness safety service"
    },
    {
      title: "Complete Pet Care Services for Your Beloved Companions",
      description: "Explore PetSathi's services, including walking, care, health and wellness, training, nutrition, and pet care guides.",
      href: "services/index.html",
      icon: "🧭",
      category: "pet-services",
      categories: ["pet-services", "pet-guidance"],
      keywords: "pet services dog walking pet sitting grooming training wellness"
    },
    {
      title: "Find a Walking Companion",
      description: "Discover walking companions for dogs and explore caregiver information for other companion animals.",
      href: "walker/index.html",
      species: ["dogs", "cats", "birds", "rabbits"],
      icon: "🚶",
      category: "pet-services",
      categories: ["pet-services"],
      keywords: "walker dog walking companion caregiver walkers"
    },
    {
      title: "Pet Guidance",
      description: "Explore general educational information about nutrition, exercise, grooming, and responsible pet care.",
      href: "services/guidance.html",
      icon: "📘",
      category: "pet-guidance",
      categories: ["pet-guidance", "pet-care"],
      keywords: "pet guidance nutrition exercise grooming responsible care"
    },
    {
      title: "Pet Care",
      description: "Discover introductory care topics to help make everyday life comfortable and enriching for pets.",
      href: "services/pet-care.html",
      icon: "💚",
      category: "pet-guidance",
      categories: ["pet-guidance", "pet-care"],
      keywords: "pet care everyday comfort enrichment"
    },
    {
      title: "Explore Pet Categories & Care Guides",
      description: "Browse dogs, cats, birds, rabbits, reptiles, and aquatic companions, with breed, care, and nutrition guides.",
      href: "pets/index.html",
      species: ["dogs", "cats", "birds", "rabbits", "fish", "reptiles"],
      icon: "🐾",
      category: "pet-guidance",
      categories: ["pet-guidance", "pet-care", "pet-breeds"],
      keywords: "all pets animals species dogs cats birds rabbits reptiles fish breeds care nutrition"
    },
    {
      title: "Pet Adoption",
      description: "Explore ethical adoption, animal rescue partnerships, homecoming checklists, and guidance for welcoming a rescued pet.",
      href: "services/index.html#service-pet-adoption",
      icon: "🏡",
      category: "pet-services",
      categories: ["pet-services", "pet-guidance"],
      keywords: "pet adoption adopt rescued rescue shelter homecoming"
    },
    {
      title: "Community Guidelines",
      description: "Learn about expected behaviour, pet welfare standards, safety practices, and responsibilities for PetSathi members.",
      href: "community-guidelines.html",
      icon: "🤝",
      category: "community",
      categories: ["community"],
      keywords: "community members behaviour behavior safety welfare responsibilities"
    },
    {
      title: "Reviews & Ratings",
      description: "Read sample PetSathi reviews, explore service feedback, and share your own experience.",
      href: "reviews.html",
      icon: "⭐",
      category: "community",
      categories: ["community", "pet-services"],
      keywords: "community reviews ratings feedback experience service"
    },
    {
      title: "Notifications",
      description: "Stay updated with PetSathi alerts, pet care reminders, walking logs, booking confirmations, and announcements.",
      href: "notifications.html",
      icon: "🔔",
      category: "community",
      categories: ["community"],
      keywords: "community notifications alerts reminders walking bookings announcements"
    }
  ];

  const categoryCountElements = new Map(
    Object.keys(categories).map((category) => [
      category,
      document.getElementById(`count-${category}`)
    ])
  );
  const suggestionButtons = document.querySelectorAll("[data-suggestion]");
  const queryParams = new URLSearchParams(window.location.search);
  const validCategories = Object.keys(categories);
  const validSpecies = Object.keys(species);
  const requestedCategory = queryParams.get("category");
  const requestedSpecies = queryParams.get("species");

  let activeCategory = validCategories.includes(requestedCategory)
    ? requestedCategory
    : "all";
  let activeSpecies = validSpecies.includes(requestedSpecies)
    ? requestedSpecies
    : "all";

  searchInput.value = queryParams.get("q") || "";
  let committedSearchState = {
    query: searchInput.value.trim(),
    category: activeCategory,
    species: activeSpecies
  };

  function normalizeText(value) {
    return String(value || "")
      .toLowerCase()
      .replace(/&/g, " and ")
      .replace(/[^a-z0-9]+/g, " ")
      .trim()
      .replace(/\s+/g, " ");
  }

  function matchesToken(text, token) {
    return normalizeText(text).split(" ").some((word) =>
      word === token ||
      (token.length >= 2 && word.startsWith(token) && word.length - token.length <= 6) ||
      (token.length > 3 && word.includes(token))
    );
  }

  function matchesQuery(result, tokens) {
    if (tokens.length === 0) return true;

    const searchableText = normalizeText(
      `${result.title} ${result.description} ${result.keywords} ${
        result.categories.map((category) => categories[category]).join(" ")
      }`
    );

    return tokens.every((token) => matchesToken(searchableText, token));
  }

  function getResultSpecies(result) {
    const match = result.href.match(
      /(?:^|\/)pets\/(dogs|cats|birds|rabbits|fish|reptiles)(?:\/|$)/
    );
    return match ? match[1] : "";
  }

  function matchesResultSpecies(result, selectedSpecies) {
    return result.species
      ? result.species.includes(selectedSpecies)
      : getResultSpecies(result) === selectedSpecies;
  }

  function getResultImage(result) {
    if (resultImages[result.href]) return resultImages[result.href];
    const resultSpecies = getResultSpecies(result);
    if (resultSpecies) return speciesImages[resultSpecies];
    return result.href.includes("pets/other/")
      ? speciesImages.smallPets
      : speciesImages.general;
  }

  function relevanceScore(result, tokens) {
    const title = normalizeText(result.title);
    const searchableText = `${result.description} ${result.keywords}`;

    return tokens.reduce((score, token) => {
      if (matchesToken(title, token)) return score + 5;
      if (matchesToken(searchableText, token)) return score + 2;
      return score;
    }, 0);
  }

  function createResultCard(result, index) {
    const card = document.createElement("article");
    card.className = "search-result-card";
    card.dataset.order = String(index);

    const visual = document.createElement("div");
    visual.className = "result-image";
    visual.dataset.resultHref = result.href;
    visual.setAttribute("aria-hidden", "true");

    const image = document.createElement("img");
    image.src = getResultImage(result);
    image.alt = "";
    image.loading = "lazy";
    image.decoding = "async";
    visual.appendChild(image);

    const badge = document.createElement("span");
    badge.className = "result-badge";
    badge.textContent = categories[result.category];
    visual.appendChild(badge);
    card.appendChild(visual);

    const body = document.createElement("div");
    body.className = "result-card-body";

    const meta = document.createElement("div");
    meta.className = "result-card-meta";
    meta.textContent = categories[result.category].toUpperCase();
    body.appendChild(meta);

    const heading = document.createElement("h3");
    const titleLink = document.createElement("a");
    titleLink.href = result.href;
    titleLink.textContent = result.title;
    heading.appendChild(titleLink);
    body.appendChild(heading);

    const description = document.createElement("p");
    description.textContent = result.description;
    body.appendChild(description);

    const action = document.createElement("a");
    action.className = "result-link";
    action.href = result.href;
    const actionLabel = result.actionLabel || (
      result.categories.includes("community")
        ? "View Details"
        : result.categories.includes("pet-services")
          ? "Explore Service"
          : "Explore More"
    );
    action.append(
      document.createTextNode(
        `${actionLabel} `
      )
    );
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "→";
    action.appendChild(arrow);
    body.appendChild(action);

    card.appendChild(body);
    return card;
  }

  function createSearchUrl(query, category, selectedSpecies) {
    const url = new URL(window.location.href);

    if (query.trim()) {
      url.searchParams.set("q", query.trim());
    } else {
      url.searchParams.delete("q");
    }

    if (category === "all") {
      url.searchParams.delete("category");
    } else {
      url.searchParams.set("category", category);
    }

    if (selectedSpecies === "all") {
      url.searchParams.delete("species");
    } else {
      url.searchParams.set("species", selectedSpecies);
    }

    return url;
  }

  function updateSearchUrl(query) {
    const url = createSearchUrl(query, activeCategory, activeSpecies);
    window.history.replaceState(window.history.state, "", url);
  }

  function commitSearchUrl(query) {
    const nextState = {
      query: query.trim(),
      category: activeCategory,
      species: activeSpecies
    };
    const stateIsUnchanged =
      nextState.query === committedSearchState.query &&
      nextState.category === committedSearchState.category &&
      nextState.species === committedSearchState.species;

    if (stateIsUnchanged) {
      updateSearchUrl(query);
      return;
    }

    const previousUrl = createSearchUrl(
      committedSearchState.query,
      committedSearchState.category,
      committedSearchState.species
    );
    window.history.replaceState(window.history.state, "", previousUrl);

    const nextUrl = createSearchUrl(
      nextState.query,
      nextState.category,
      nextState.species
    );
    window.history.pushState(window.history.state, "", nextUrl);
    committedSearchState = nextState;
  }

  function renderResults() {
    const query = searchInput.value.trim();
    const tokens = normalizeText(query).split(" ").filter(Boolean);
    const matchingQuery = searchIndex
      .map((result, index) => ({ result, index }))
      .filter(({ result }) => matchesQuery(result, tokens));

    const speciesMatches = matchingQuery.filter(({ result }) =>
      activeSpecies === "all" || matchesResultSpecies(result, activeSpecies)
    );
    const categoryMatches = speciesMatches.filter(({ result }) =>
      activeCategory === "all" || result.categories.includes(activeCategory)
    );

    categoryCountElements.forEach((element, category) => {
      if (!element) return;
      const count = category === "all"
        ? speciesMatches.length
        : speciesMatches.filter(({ result }) =>
          result.categories.includes(category)
        ).length;
      element.textContent = String(count);
    });

    const sortMode = sortSelect.value;
    categoryMatches.sort((a, b) => {
      if (sortMode === "az") {
        return a.result.title.localeCompare(b.result.title);
      }

      if (sortMode === "za") {
        return b.result.title.localeCompare(a.result.title);
      }

      if (tokens.length > 0) {
        const scoreDifference =
          relevanceScore(b.result, tokens) - relevanceScore(a.result, tokens);
        if (scoreDifference !== 0) return scoreDifference;
      }

      return a.index - b.index;
    });

    const fragment = document.createDocumentFragment();
    categoryMatches.forEach(({ result, index }) => {
      fragment.appendChild(createResultCard(result, index));
    });
    resultsGrid.replaceChildren(fragment);

    const categoryLabel = categories[activeCategory];
    const speciesLabel = species[activeSpecies];
    const count = categoryMatches.length;
    const resultNoun = `result${count === 1 ? "" : "s"}`;
    const queryDescription = query ? ` for "${query}"` : "";
    const categoryDescription = activeCategory === "all"
      ? ""
      : ` in ${categoryLabel}`;
    const speciesDescription = activeSpecies === "all"
      ? ""
      : ` for ${speciesLabel}`;

    resultsHeading.textContent = query
      ? `Search results for "${query}"`
      : activeSpecies !== "all"
        ? speciesLabel
        : categoryLabel;
    activeCategoryLabel.textContent = categoryLabel;
    activeSpeciesLabel.textContent = speciesLabel;
    currentQueryLabel.textContent = query || "All topics";
    clearSearchButton.hidden = !query;

    if (count === 0) {
      resultsCount.textContent =
        `No results found${queryDescription}${categoryDescription}${speciesDescription}.`;
      queryStatus.textContent =
        `No matching PetSathi pages${queryDescription}${categoryDescription}${speciesDescription}.`;
      noResults.hidden = false;
      resultsGrid.hidden = true;
    } else {
      resultsGrid.hidden = false;
      noResults.hidden = true;

      if (query) {
        resultsCount.textContent =
          `Found ${count} ${resultNoun}${queryDescription}${categoryDescription}${speciesDescription}.`;
        queryStatus.textContent =
          `Showing ${count} matching ${resultNoun}${categoryDescription}${speciesDescription}.`;
      } else if (activeCategory !== "all" || activeSpecies !== "all") {
        resultsCount.textContent =
          `Showing ${count} ${resultNoun}${categoryDescription}${speciesDescription}.`;
        queryStatus.textContent = activeSpecies === "all"
          ? `Browsing ${categoryLabel}.`
          : `Browsing ${speciesLabel}${categoryDescription}.`;
      } else {
        resultsCount.textContent =
          `Showing all ${count} PetSathi resources.`;
        queryStatus.textContent = "Showing all PetSathi resources.";
      }
    }

    categoryButtons.forEach((button) => {
      const isActive = button.dataset.category === activeCategory;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    speciesButtons.forEach((button) => {
      const isActive = button.dataset.species === activeSpecies;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

  }

  searchInput.addEventListener("input", () => {
    renderResults();
  });

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    commitSearchUrl(searchInput.value);
    renderResults();
  });

  categoryButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category || "all";
      commitSearchUrl(searchInput.value);
      renderResults();
    });
  });

  speciesButtons.forEach((button) => {
    button.addEventListener("click", () => {
      activeSpecies = button.dataset.species || "all";
      commitSearchUrl(searchInput.value);
      renderResults();
    });
  });

  sortSelect.addEventListener("change", renderResults);

  clearSearchButton.addEventListener("click", () => {
    searchInput.value = "";
    commitSearchUrl(searchInput.value);
    renderResults();
    searchInput.focus();
  });

  suggestionButtons.forEach((button) => {
    button.addEventListener("click", () => {
      searchInput.value = button.dataset.suggestion || "";
      activeCategory = "all";
      activeSpecies = "all";
      commitSearchUrl(searchInput.value);
      renderResults();
      searchInput.focus();
    });
  });

  resetButton.addEventListener("click", () => {
    searchInput.value = "";
    activeCategory = "all";
    activeSpecies = "all";
    sortSelect.value = "relevance";
    commitSearchUrl(searchInput.value);
    renderResults();
    searchInput.focus();
  });

  window.addEventListener("popstate", () => {
    const params = new URLSearchParams(window.location.search);
    const requestedCategory = params.get("category");
    const requestedSpecies = params.get("species");

    searchInput.value = params.get("q") || "";
    activeCategory = validCategories.includes(requestedCategory)
      ? requestedCategory
      : "all";
    activeSpecies = validSpecies.includes(requestedSpecies)
      ? requestedSpecies
      : "all";
    committedSearchState = {
      query: searchInput.value.trim(),
      category: activeCategory,
      species: activeSpecies
    };

    renderResults();
    updateSearchUrl(searchInput.value);
  });

  renderResults();
  updateSearchUrl(searchInput.value);
});
